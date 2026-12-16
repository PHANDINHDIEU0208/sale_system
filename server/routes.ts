import crypto from 'crypto';
import express from 'express';
import {
  attachOptionalUser,
  requireAuth,
  requireRole,
  signSessionToken,
  type AuthedRequest,
} from './auth.ts';
import { CONTACT_GROUPS } from './contacts.ts';
import { detectSensitiveDataWarnings, redactSensitiveText, sanitizeAttachmentName } from './privacy.ts';
import { isFaqEffectiveNow, normalizeVietnamese, repo } from './repository.ts';
import { hashPassword, scopeForRole, verifyPassword } from './seed.ts';
import type {
  EnrichedContactGroup,
  FaqApprovalStep,
  FaqContentType,
  FaqRecord,
  IncidentStatus,
  IssueType,
  ProductCode,
  RequestPriority,
  RequestStatus,
  Role,
  RoutingRule,
  SupportRequest,
} from '../shared/types.ts';

function buildApprovalChain(contentType: FaqContentType): FaqApprovalStep[] {
  if (contentType === 'Policy') {
    return [
      { stepOrder: 1, requiredRole: 'FAQ_OWNER', status: 'Pending' },
      { stepOrder: 2, requiredRole: 'APPROVER', status: 'Pending' },
      { stepOrder: 3, requiredRole: 'PTKD', status: 'Pending' },
    ];
  }
  if (contentType === 'Process') {
    return [
      { stepOrder: 1, requiredRole: 'PTKD', status: 'Pending' },
      { stepOrder: 2, requiredRole: 'APPROVER', status: 'Pending' },
    ];
  }
  if (contentType === 'System/IT') {
    return [
      { stepOrder: 1, requiredRole: 'SUPPORT_OWNER', status: 'Pending' },
      { stepOrder: 2, requiredRole: 'PTKD', status: 'Pending' },
    ];
  }
  return [{ stepOrder: 1, requiredRole: 'PTKD', status: 'Pending' }];
}

function computeSlaHours(priority: RequestPriority): number {
  if (priority === 'Urgent') return 2;
  if (priority === 'High') return 4;
  return 8;
}

export function createApiRouter(): express.Router {
  const router = express.Router();
  router.use(express.json({ limit: '2mb' }));

  // Healthcheck
  router.get('/health', (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  // Auth status & session check
  router.get('/auth/status', attachOptionalUser, (req: AuthedRequest, res) => {
    const store = repo.getSnapshot();
    const hasEnvAdminPasscode = Boolean(
      process.env.ONESUPPORT_ADMIN_PASSCODE && process.env.ONESUPPORT_ADMIN_PASSCODE.trim().length > 0,
    );
    res.json({
      adminClaimed: store.adminClaimed,
      hasEnvAdminPasscode,
      user: req.user || null,
    });
  });

  // First-run one-time System Admin claim (locks once claimed or if env passcode is set)
  router.post('/auth/claim-admin', async (req, res) => {
    try {
      const store = repo.getSnapshot();
      const hasEnvAdminPasscode = Boolean(
        process.env.ONESUPPORT_ADMIN_PASSCODE && process.env.ONESUPPORT_ADMIN_PASSCODE.trim().length > 0,
      );
      if (hasEnvAdminPasscode) {
        res.status(403).json({
          error: 'Hệ thống đang cấu hình mật khẩu quản trị qua biến môi trường. Vui lòng đăng nhập trực tiếp.',
        });
        return;
      }
      if (store.adminClaimed) {
        res.status(403).json({
          error: 'Quản trị viên hệ thống đã được thiết lập trước đó.',
        });
        return;
      }

      const displayName = String(req.body?.displayName || '').trim() || 'Quản trị viên Hệ thống';
      const email = String(req.body?.email || '').trim().toLowerCase();
      const password = String(req.body?.password || '');

      if (!email || !email.includes('@')) {
        res.status(400).json({ error: 'Vui lòng nhập email hợp lệ.' });
        return;
      }
      if (password.length < 8) {
        res.status(400).json({ error: 'Mật khẩu quản trị phải có tối thiểu 8 ký tự.' });
        return;
      }

      const { hash, salt } = hashPassword(password);
      const createdUser = await repo.mutate((draft) => {
        if (draft.adminClaimed) {
          throw new Error('ALREADY_CLAIMED');
        }
        const existing = draft.users.find((u) => u.email.toLowerCase() === email);
        if (existing) {
          existing.role = 'ADMIN';
          existing.accessScope = 'ALL';
          existing.displayName = displayName;
          existing.passwordHash = hash;
          existing.passwordSalt = salt;
          existing.activeFlag = true;
          draft.adminClaimed = true;
          repo.pushAudit(draft, repo.sanitizeUser(existing), 'CLAIM_ADMIN', 'USER_MASTER', existing.userId, 'Thiết lập Quản trị viên hệ thống lần đầu.');
          return repo.sanitizeUser(existing);
        }

        const newAdmin = {
          userId: `USR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
          displayName,
          email,
          businessUnit: 'Khối Công nghệ & Vận hành HO',
          channel: 'Head Office',
          role: 'ADMIN' as const,
          activeFlag: true,
          accessScope: 'ALL' as const,
          passwordHash: hash,
          passwordSalt: salt,
        };
        draft.users.push(newAdmin);
        draft.adminClaimed = true;
        repo.pushAudit(draft, repo.sanitizeUser(newAdmin), 'CLAIM_ADMIN', 'USER_MASTER', newAdmin.userId, 'Thiết lập Quản trị viên hệ thống lần đầu.');
        return repo.sanitizeUser(newAdmin);
      });

      const token = signSessionToken(createdUser.userId, createdUser.role);
      res.status(201).json({ token, user: createdUser });
    } catch (err) {
      if (err instanceof Error && err.message === 'ALREADY_CLAIMED') {
        res.status(403).json({ error: 'Quản trị viên hệ thống đã được thiết lập.' });
        return;
      }
      res.status(500).json({ error: 'Không thể thiết lập tài khoản quản trị.' });
    }
  });

  // Self-registration for CBBH frontline staff only
  router.post('/auth/register', async (req, res) => {
    try {
      const displayName = String(req.body?.displayName || '').trim();
      const email = String(req.body?.email || '').trim().toLowerCase();
      const businessUnit = String(req.body?.businessUnit || '').trim() || 'CN Hà Nội';
      const channel = String(req.body?.channel || '').trim() || 'Bán lẻ';
      const password = String(req.body?.password || '');

      if (!displayName || !email || !email.includes('@')) {
        res.status(400).json({ error: 'Vui lòng nhập đầy đủ họ tên và email hợp lệ.' });
        return;
      }
      if (password.length < 6) {
        res.status(400).json({ error: 'Mật khẩu phải có tối thiểu 6 ký tự.' });
        return;
      }

      const { hash, salt } = hashPassword(password);
      const user = await repo.mutate((draft) => {
        if (draft.users.some((u) => u.email.toLowerCase() === email)) {
          throw new Error('EMAIL_EXISTS');
        }
        const newUser = {
          userId: `USR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
          displayName,
          email,
          businessUnit,
          channel,
          role: 'CBBH' as const,
          activeFlag: true,
          accessScope: 'SELF' as const,
          passwordHash: hash,
          passwordSalt: salt,
        };
        draft.users.push(newUser);
        repo.pushAudit(draft, repo.sanitizeUser(newUser), 'USER_REGISTER', 'USER_MASTER', newUser.userId, `Đăng ký tài khoản ĐVKD (${businessUnit}).`);
        return repo.sanitizeUser(newUser);
      });

      const token = signSessionToken(user.userId, user.role);
      res.status(201).json({ token, user });
    } catch (err) {
      if (err instanceof Error && err.message === 'EMAIL_EXISTS') {
        res.status(409).json({ error: 'Email này đã được đăng ký trong hệ thống.' });
        return;
      }
      res.status(500).json({ error: 'Không thể đăng ký tài khoản.' });
    }
  });

  // Standard email/password login
  router.post('/auth/login', async (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (!email || !password) {
      res.status(400).json({ error: 'Vui lòng nhập email và mật khẩu.' });
      return;
    }

    const store = repo.getSnapshot();
    const envPasscode = (process.env.ONESUPPORT_ADMIN_PASSCODE || '').trim();

    // Support env passcode login for admin@vpbank.pilot when configured
    if (envPasscode && (email === 'admin@vpbank.pilot' || email === 'admin')) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPasscode);
      if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
        const adminUser = await repo.mutate((draft) => {
          let existing = draft.users.find((u) => u.email === 'admin@vpbank.pilot');
          if (!existing) {
            existing = {
              userId: 'USR-ENV-ADMIN',
              displayName: 'Quản trị viên Hệ thống',
              email: 'admin@vpbank.pilot',
              businessUnit: 'Khối Công nghệ & Vận hành HO',
              channel: 'Head Office',
              role: 'ADMIN',
              activeFlag: true,
              accessScope: 'ALL',
              passwordHash: '',
              passwordSalt: '',
            };
            draft.users.push(existing);
          }
          return repo.sanitizeUser(existing);
        });
        const token = signSessionToken(adminUser.userId, adminUser.role);
        res.json({ token, user: adminUser });
        return;
      }
    }

    const found = store.users.find((u) => u.email.toLowerCase() === email);
    if (!found || !found.activeFlag) {
      res.status(401).json({ error: 'Email hoặc mật khẩu không chính xác.' });
      return;
    }
    if (!found.passwordHash) {
      res.status(401).json({
        error: 'Tài khoản này chưa được kích hoạt mật khẩu. Vui lòng liên hệ Quản trị viên để cấp mật khẩu hoặc đăng ký tài khoản mới.',
      });
      return;
    }
    if (!verifyPassword(password, found.passwordHash, found.passwordSalt)) {
      res.status(401).json({ error: 'Email hoặc mật khẩu không chính xác.' });
      return;
    }

    const safeUser = repo.sanitizeUser(found);
    const token = signSessionToken(safeUser.userId, safeUser.role);
    res.json({ token, user: safeUser });
  });

  // Home overview (public knowledge + confirmed public incidents)
  router.get('/home', attachOptionalUser, (_req: AuthedRequest, res) => {
    const store = repo.getSnapshot();
    const recentFaqs = [...store.faqs]
      .filter((f) => f.publishStatus === 'Published' && f.confirmStatus === 'Confirmed' && isFaqEffectiveNow(f))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 6);

    const activeIncidents = store.incidents
      .filter((i) => i.status === 'Confirmed' || i.status === 'In Progress')
      .map((inc) => ({
        ...inc,
        title: redactSensitiveText(inc.title),
        symptom: redactSensitiveText(inc.symptom),
        publicMessage: redactSensitiveText(inc.publicMessage),
        subscriberUserIds: [], // never expose individual user IDs publicly
        affectedUnitCount: inc.affectedUnits.length,
      }));

    const popularSearches = [
      'BIO_CARD_134',
      'DA12_005',
      'ERR-CC-403',
      'WA_LOAN_OPEN',
      'lập lịch trả nợ',
      'NFC',
    ];

    const categoryOrder = [
      'IT',
      'KYC / eKYC',
      'Nhập liệu hồ sơ',
      'Sản phẩm / Chính sách',
      'CPC / Thẩm định',
      'LOS / Giải ngân',
      'Quy trình phối hợp',
      'Cập nhật hệ thống',
      'Dữ liệu & Báo cáo',
    ];
    const catMap = new Map<string, { name: string; count: number; confirmedCount: number }>();
    for (const f of store.faqs) {
      const name = f.category || 'Khác';
      const entry = catMap.get(name) || { name, count: 0, confirmedCount: 0 };
      entry.count += 1;
      if (f.confirmStatus === 'Confirmed' && isFaqEffectiveNow(f)) {
        entry.confirmedCount += 1;
      }
      catMap.set(name, entry);
    }
    const faqCategories = Array.from(catMap.values()).sort((a, b) => {
      const ia = categoryOrder.indexOf(a.name);
      const ib = categoryOrder.indexOf(b.name);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return b.count - a.count;
    });

    res.json({
      recentFaqs,
      activeIncidents,
      popularSearches,
      routingOwners: store.routingOwners,
      totalFaqCount: store.faqs.length,
      faqCategories,
    });
  });

  // Contact Directory connected to Knowledge System & Routing Owners
  router.get('/contacts', (_req, res) => {
    const store = repo.getSnapshot();
    const publishedFaqs = store.faqs.filter((f) => f.publishStatus !== 'Draft' && f.publishStatus !== 'Retired');

    const groups: EnrichedContactGroup[] = CONTACT_GROUPS.map((group) => {
      const catSet = new Set(group.relatedFaqCategories);
      const matchedFaqs = publishedFaqs.filter(
        (f) => catSet.has(f.category) || group.relatedOwnerIds.includes(f.defaultOwnerId),
      );
      const prioritizedFaqs = [...matchedFaqs].sort((a, b) => {
        const aScore = a.confirmStatus === 'Confirmed' && isFaqEffectiveNow(a) ? 0 : 1;
        const bScore = b.confirmStatus === 'Confirmed' && isFaqEffectiveNow(b) ? 0 : 1;
        if (aScore !== bScore) return aScore - bScore;
        return a.faqId.localeCompare(b.faqId);
      });

      const routingOwners = store.routingOwners.filter((o) => group.relatedOwnerIds.includes(o.ownerId));

      return {
        ...group,
        matchedFaqCount: matchedFaqs.length,
        sampleFaqs: prioritizedFaqs.slice(0, 3).map((f) => ({
          faqId: f.faqId,
          question: f.question,
          product: f.product,
          category: f.category,
          confirmStatus: f.confirmStatus,
        })),
        routingOwners,
      };
    });

    res.json({
      groups,
      totalFaqCount: publishedFaqs.length,
      routingOwners: store.routingOwners,
    });
  });

  // Knowledge Search (FR-01)
  router.get('/faqs/search', attachOptionalUser, async (req: AuthedRequest, res) => {
    const query = String(req.query.q || '').trim();
    const product = String(req.query.product || 'ALL');
    const category = String(req.query.category || 'ALL');
    const confirmStatus = String(req.query.confirmStatus || 'ALL');
    const onlyEffective = req.query.onlyEffective === '1';
    const shouldLog = req.query.log === '1' && query.length > 0;

    const results = repo.searchFaqs({
      query,
      product,
      category,
      confirmStatus,
      onlyEffective,
    });

    if (shouldLog) {
      await repo.mutate((draft) => {
        draft.searchSeq += 1;
        draft.searchLogs.unshift({
          searchId: `SRH-${String(draft.searchSeq).padStart(4, '0')}`,
          query,
          normalizedQuery: normalizeVietnamese(query),
          productFilter: product,
          resultCount: results.length,
          topFaqId: results[0]?.faq.faqId,
          userId: req.user?.userId || 'ANONYMOUS',
          businessUnit: req.user?.businessUnit || 'ĐVKD (Chưa đăng nhập)',
          createdAt: new Date().toISOString(),
        });
      });
    }

    const store = repo.getSnapshot();
    const categoryOrder = [
      'IT',
      'KYC / eKYC',
      'Nhập liệu hồ sơ',
      'Sản phẩm / Chính sách',
      'CPC / Thẩm định',
      'LOS / Giải ngân',
      'Quy trình phối hợp',
      'Cập nhật hệ thống',
      'Dữ liệu & Báo cáo',
    ];
    const catCounts = new Map<string, number>();
    for (const f of store.faqs) {
      catCounts.set(f.category, (catCounts.get(f.category) || 0) + 1);
    }
    const categories = Array.from(catCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => {
        const ia = categoryOrder.indexOf(a.name);
        const ib = categoryOrder.indexOf(b.name);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return b.count - a.count;
      });

    res.json({
      query,
      total: results.length,
      results,
      categories,
      isLowConfidence: results.length > 0 && results.every((r) => r.confidence === 'low'),
    });
  });

  // FAQ Detail (FR-02)
  router.get('/faqs/:faqId', attachOptionalUser, (req: AuthedRequest, res) => {
    const store = repo.getSnapshot();
    const faq = store.faqs.find((f) => f.faqId === req.params.faqId);
    if (!faq) {
      res.status(404).json({ error: 'Không tìm thấy nội dung hướng dẫn.' });
      return;
    }

    const canViewDrafts =
      req.user && ['FAQ_OWNER', 'APPROVER', 'PTKD', 'ADMIN'].includes(req.user.role);
    if (faq.publishStatus === 'Draft' && !canViewDrafts) {
      res.status(403).json({ error: 'Bản nháp này chưa được phát hành cho ĐVKD.' });
      return;
    }

    const versions = store.faqVersions
      .filter((v) => v.faqId === faq.faqId)
      .sort((a, b) => b.versionNumber - a.versionNumber);

    const relatedFaqs = store.faqs.filter(
      (f) => faq.relatedFaqIds.includes(f.faqId) && f.publishStatus !== 'Draft',
    );

    const feedbacks = store.faqFeedbacks.filter((fb) => fb.faqId === faq.faqId);
    const helpfulCount = feedbacks.filter((f) => f.outcome === 'helpful').length;
    const unresolvedCount = feedbacks.filter((f) => f.outcome === 'unresolved').length;
    const defaultOwner = store.routingOwners.find((o) => o.ownerId === faq.defaultOwnerId) || null;

    res.json({
      faq,
      isEffectiveNow: isFaqEffectiveNow(faq),
      versions,
      relatedFaqs,
      defaultOwner,
      feedbackSummary: { helpfulCount, unresolvedCount, total: feedbacks.length },
    });
  });

  // FAQ Feedback (FR-02 / FR-08)
  router.post('/faqs/:faqId/feedback', requireAuth, async (req: AuthedRequest, res) => {
    const outcome = req.body?.outcome as 'helpful' | 'not_helpful' | 'unresolved';
    if (!['helpful', 'not_helpful', 'unresolved'].includes(outcome)) {
      res.status(400).json({ error: 'Loại phản hồi không hợp lệ.' });
      return;
    }
    const comment = req.body?.comment ? String(req.body.comment).slice(0, 500) : undefined;
    const faqId = String(req.params.faqId);

    const record = await repo.mutate((draft) => {
      const exists = draft.faqs.some((f) => f.faqId === faqId);
      if (!exists) throw new Error('NOT_FOUND');
      draft.feedbackSeq += 1;
      const fb = {
        feedbackId: `FB-${String(draft.feedbackSeq).padStart(4, '0')}`,
        faqId,
        userId: req.user!.userId,
        businessUnit: req.user!.businessUnit,
        outcome,
        comment,
        createdAt: new Date().toISOString(),
      };
      draft.faqFeedbacks.unshift(fb);
      return fb;
    });

    res.status(201).json({ feedback: record });
  });

  // Guided Support & Routing Evaluation (FR-03)
  router.get('/routing/meta', (_req, res) => {
    const store = repo.getSnapshot();
    res.json({
      owners: store.routingOwners,
      rulesCount: store.routingRules.filter((r) => r.activeFlag).length,
    });
  });

  router.post('/routing/evaluate', (req, res) => {
    const evaluation = repo.evaluateRouting({
      product: req.body?.product,
      processStep: req.body?.processStep,
      issueType: req.body?.issueType,
      errorCode: req.body?.errorCode,
      clarifiedOwnerId: req.body?.clarifiedOwnerId,
    });
    res.json(evaluation);
  });

  // Support Requests List (FR-04) — Server-side scope enforced
  router.get('/requests', requireAuth, (req: AuthedRequest, res) => {
    const store = repo.getSnapshot();
    const user = req.user!;
    const scopeMode = String(req.query.scope || 'default'); // 'ho' for Head Office Queue

    let list = store.requests.filter((r) => {
      if (scopeMode === 'ho') {
        if (!['SUPPORT_OWNER', 'BDM', 'ADMIN', 'PTKD'].includes(user.role)) return false;
        if (user.role === 'SUPPORT_OWNER' && user.assignedOwnerId) {
          return r.ownerId === user.assignedOwnerId;
        }
        return true;
      }
      return repo.canUserAccessRequest(user, r);
    });

    const status = String(req.query.status || 'ALL');
    const product = String(req.query.product || 'ALL');
    const ownerId = String(req.query.ownerId || 'ALL');
    const q = normalizeVietnamese(String(req.query.q || ''));

    if (status !== 'ALL') list = list.filter((r) => r.status === status);
    if (product !== 'ALL') list = list.filter((r) => r.product === product);
    if (ownerId !== 'ALL') list = list.filter((r) => r.ownerId === ownerId);
    if (q) {
      list = list.filter(
        (r) =>
          normalizeVietnamese(r.requestId).includes(q) ||
          normalizeVietnamese(r.title).includes(q) ||
          normalizeVietnamese(r.description).includes(q) ||
          normalizeVietnamese(r.errorCode).includes(q),
      );
    }

    const sorted = [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    res.json({ requests: sorted, owners: store.routingOwners });
  });

  // Request Detail + History
  router.get('/requests/:requestId', requireAuth, (req: AuthedRequest, res) => {
    const store = repo.getSnapshot();
    const request = store.requests.find((r) => r.requestId === req.params.requestId);
    if (!request) {
      res.status(404).json({ error: 'Không tìm thấy yêu cầu.' });
      return;
    }
    if (!repo.canUserAccessRequest(req.user!, request)) {
      res.status(403).json({ error: 'Bạn không có quyền xem yêu cầu ngoài phạm vi đơn vị/phân quyền.' });
      return;
    }

    const isHoUser = ['SUPPORT_OWNER', 'BDM', 'ADMIN', 'PTKD'].includes(req.user!.role);
    const history = store.requestHistory
      .filter((h) => h.requestId === request.requestId && (isHoUser || h.visibility === 'public'))
      .sort((a, b) => a.actionTimestamp.localeCompare(b.actionTimestamp));

    const owner = store.routingOwners.find((o) => o.ownerId === request.ownerId) || null;
    const linkedFaq = request.faqId ? store.faqs.find((f) => f.faqId === request.faqId) || null : null;
    const linkedIncident = request.incidentId
      ? store.incidents.find((i) => i.incidentId === request.incidentId) || null
      : null;

    res.json({ request, history, owner, linkedFaq, linkedIncident });
  });

  // Create Support Request (FR-04 + FR-05 Pilot Incident Detection) — Atomic concurrency-safe ID generation
  router.post('/requests', requireAuth, async (req: AuthedRequest, res) => {
    try {
      const user = req.user!;
      const product = req.body?.product as ProductCode;
      const processStep = String(req.body?.processStep || '').trim();
      const issueType = req.body?.issueType as IssueType;
      const title = String(req.body?.title || '').trim();
      const description = String(req.body?.description || '').trim();
      const errorCode = String(req.body?.errorCode || '').trim().toUpperCase();
      const ownerId = String(req.body?.ownerId || '').trim();
      const faqId = req.body?.faqId ? String(req.body.faqId).trim() : undefined;
      const incidentId = req.body?.incidentId ? String(req.body.incidentId).trim() : undefined;
      const evidenceFields =
        req.body?.evidenceFields && typeof req.body.evidenceFields === 'object'
          ? (req.body.evidenceFields as Record<string, string>)
          : {};
      const attachmentNames = Array.isArray(req.body?.attachmentNames)
        ? req.body.attachmentNames.map((n: unknown) => sanitizeAttachmentName(String(n))).slice(0, 5)
        : [];

      if (!product || !processStep || !issueType || !title || !description || !ownerId) {
        res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin bắt buộc trước khi gửi yêu cầu.' });
        return;
      }

      const warnings = [
        ...detectSensitiveDataWarnings(title),
        ...detectSensitiveDataWarnings(description),
        ...Object.values(evidenceFields).flatMap((v) => detectSensitiveDataWarnings(String(v))),
      ];

      const evaluation = repo.evaluateRouting({
        product,
        processStep,
        issueType,
        errorCode,
        clarifiedOwnerId: ownerId,
      });

      const priority: RequestPriority =
        req.body?.priority && ['Normal', 'High', 'Urgent'].includes(req.body.priority)
          ? req.body.priority
          : evaluation.priority;

      const result = await repo.mutate((draft) => {
        const validOwner = draft.routingOwners.find((o) => o.ownerId === ownerId && o.activeFlag);
        if (!validOwner) {
          throw new Error('INVALID_OWNER');
        }

        draft.requestSeq += 1;
        const requestId = `REQ-2026-${String(draft.requestSeq).padStart(4, '0')}`;
        const now = new Date();
        const slaHours = computeSlaHours(priority);
        const slaDueAt = new Date(now.getTime() + slaHours * 60 * 60 * 1000).toISOString();

        const newReq: SupportRequest = {
          requestId,
          createdBy: user.userId,
          requesterName: user.displayName,
          businessUnit: user.businessUnit,
          channel: user.channel,
          product,
          processStep,
          issueType,
          title: redactSensitiveText(title),
          description: redactSensitiveText(description),
          errorCode,
          evidenceFields,
          attachmentNames,
          faqId,
          incidentId,
          ownerId: validOwner.ownerId,
          initialOwnerId: validOwner.ownerId,
          status: 'New',
          priority,
          slaPolicyId: `SLA-${priority.toUpperCase()}-${slaHours}H`,
          slaDueAt,
          createdAt: now.toISOString(),
          updatedAt: now.toISOString(),
        };

        draft.requests.unshift(newReq);

        repo.appendRequestHistory(draft, {
          requestId,
          actionType: 'CREATE',
          oldStatus: null,
          newStatus: 'New',
          actionBy: user.userId,
          actionByName: user.displayName,
          actionRole: user.role,
          actionContent: `Tạo yêu cầu tới ${validOwner.ownerName} (${validOwner.ownerId}).${faqId ? ` Từ FAQ: ${faqId}.` : ''}`,
          visibility: 'public',
          attachmentReference: attachmentNames.join(', ') || undefined,
        });

        repo.pushNotification(draft, {
          eventType: 'REQUEST_ASSIGNED',
          category: 'request',
          title: `Yêu cầu mới ${requestId} được giao cho ${validOwner.ownerId}`,
          summary: `${user.businessUnit} · ${product} · ${newReq.title}`,
          recordId: requestId,
          targetView: 'ho-workspace',
          recipientId: `OWNER:${validOwner.ownerId}`,
          dedupKey: `${requestId}:ASSIGNED`,
        });

        // Pilot Shared Incident Detection: >= 3 distinct units within 60 mins with same product + processStep + (errorCode or similar)
        let detectedIncidentId: string | undefined = incidentId;
        const sixtyMinsAgo = now.getTime() - 60 * 60 * 1000;
        const clusterReqs = draft.requests.filter(
          (r) =>
            r.product === product &&
            r.processStep === processStep &&
            (errorCode ? r.errorCode === errorCode : true) &&
            new Date(r.createdAt).getTime() >= sixtyMinsAgo,
        );
        const distinctUnits = Array.from(new Set(clusterReqs.map((r) => r.businessUnit)));

        if (!detectedIncidentId && distinctUnits.length >= 3) {
          const existingClusterInc = draft.incidents.find(
            (i) =>
              i.product === product &&
              i.processStep === processStep &&
              (errorCode ? i.errorCode === errorCode : true) &&
              i.status !== 'Closed' &&
              i.status !== 'Resolved',
          );

          if (existingClusterInc) {
            for (const u of distinctUnits) {
              if (!existingClusterInc.affectedUnits.includes(u)) {
                existingClusterInc.affectedUnits.push(u);
              }
            }
            detectedIncidentId = existingClusterInc.incidentId;
          } else {
            draft.incidentSeq += 1;
            const newIncId = `INC-2026-${String(draft.incidentSeq).padStart(3, '0')}`;
            draft.incidents.unshift({
              incidentId: newIncId,
              title: `[Phát hiện tự động Pilot] Cụm lỗi ${errorCode || processStep} trên ${product}`,
              product,
              processStep,
              errorCode: errorCode || 'N/A',
              symptom: redactSensitiveText(
                `Ghi nhận ${distinctUnits.length} ĐVKD phản ánh cùng triệu chứng tại bước ${processStep} trong vòng 60 phút.`,
              ),
              status: 'Detected',
              ownerId: validOwner.ownerId,
              detectedAt: now.toISOString(),
              affectedUnits: distinctUnits,
              subscriberUserIds: [user.userId],
              publicMessage: 'Đang chờ Đầu mối HO xác minh sự cố diện rộng.',
              nextUpdateAt: new Date(now.getTime() + 60 * 60 * 1000).toISOString(),
              updates: [
                {
                  updateId: `INC-U-${Date.now()}`,
                  message: `Hệ thống Pilot phát hiện ${distinctUnits.length} đơn vị gặp cùng lỗi trong 60 phút.`,
                  postedBy: 'Hệ thống Phát hiện Sự cố (Pilot)',
                  postedAt: now.toISOString(),
                },
              ],
            });
            detectedIncidentId = newIncId;
          }
        }

        if (detectedIncidentId) {
          newReq.incidentId = detectedIncidentId;
          draft.incidentLinks.push({
            incidentId: detectedIncidentId,
            requestId,
            linkType: 'RELATED',
            createdAt: now.toISOString(),
            createdBy: user.userId,
          });
        }

        return { request: newReq, owner: validOwner, warnings };
      });

      res.status(201).json(result);
    } catch (err) {
      if (err instanceof Error && err.message === 'INVALID_OWNER') {
        res.status(400).json({ error: 'Đầu mối tiếp nhận phải thuộc danh sách 8 đầu mối đã được phê duyệt.' });
        return;
      }
      res.status(500).json({ error: 'Không thể tạo yêu cầu hỗ trợ.' });
    }
  });

  // Request State Transition (FR-04)
  router.post('/requests/:requestId/transition', requireAuth, async (req: AuthedRequest, res) => {
    try {
      const user = req.user!;
      const requestId = String(req.params.requestId);
      const actionType = String(req.body?.actionType || '');
      const content = String(req.body?.content || '').trim();
      const targetOwnerId = req.body?.ownerId ? String(req.body.ownerId).trim() : undefined;
      const targetIncidentId = req.body?.incidentId ? String(req.body.incidentId).trim() : undefined;
      const attachmentName = req.body?.attachmentName
        ? sanitizeAttachmentName(String(req.body.attachmentName))
        : undefined;

      const isHoRole = ['SUPPORT_OWNER', 'BDM', 'ADMIN', 'PTKD'].includes(user.role);

      const updated = await repo.mutate((draft) => {
        const ticket = draft.requests.find((r) => r.requestId === requestId);
        if (!ticket) throw new Error('NOT_FOUND');

        if (!repo.canUserAccessRequest(user, ticket) && !isHoRole) {
          throw new Error('FORBIDDEN');
        }

        const oldStatus = ticket.status;
        let newStatus: RequestStatus = oldStatus;
        let visibility: 'public' | 'internal' = 'public';
        const nowIso = new Date().toISOString();

        if (actionType === 'ACCEPT') {
          if (!isHoRole) throw new Error('FORBIDDEN');
          newStatus = 'In Progress';
        } else if (actionType === 'REQUEST_INFO') {
          if (!isHoRole) throw new Error('FORBIDDEN');
          if (!content) throw new Error('CONTENT_REQUIRED');
          newStatus = 'Waiting for Information';
          if (!ticket.firstResponseAt) ticket.firstResponseAt = nowIso;
        } else if (actionType === 'PROVIDE_INFO') {
          if (!content && !attachmentName) throw new Error('CONTENT_REQUIRED');
          newStatus = 'Information Provided';
          if (attachmentName && !ticket.attachmentNames.includes(attachmentName)) {
            ticket.attachmentNames.push(attachmentName);
          }
        } else if (actionType === 'RESPOND') {
          if (!isHoRole) throw new Error('FORBIDDEN');
          if (!content) throw new Error('CONTENT_REQUIRED');
          newStatus = 'Responded';
          if (!ticket.firstResponseAt) ticket.firstResponseAt = nowIso;
        } else if (actionType === 'INTERNAL_NOTE') {
          if (!isHoRole) throw new Error('FORBIDDEN');
          if (!content) throw new Error('CONTENT_REQUIRED');
          visibility = 'internal';
        } else if (actionType === 'REASSIGN') {
          if (!isHoRole) throw new Error('FORBIDDEN');
          const validOwner = draft.routingOwners.find((o) => o.ownerId === targetOwnerId && o.activeFlag);
          if (!validOwner) throw new Error('INVALID_OWNER');
          ticket.ownerId = validOwner.ownerId;
        } else if (actionType === 'LINK_INCIDENT') {
          if (!isHoRole) throw new Error('FORBIDDEN');
          const inc = draft.incidents.find((i) => i.incidentId === targetIncidentId);
          if (!inc) throw new Error('INCIDENT_NOT_FOUND');
          ticket.incidentId = inc.incidentId;
          if (!draft.incidentLinks.some((l) => l.incidentId === inc.incidentId && l.requestId === ticket.requestId)) {
            draft.incidentLinks.push({
              incidentId: inc.incidentId,
              requestId: ticket.requestId,
              linkType: 'RELATED',
              createdAt: nowIso,
              createdBy: user.userId,
            });
          }
          if (!inc.affectedUnits.includes(ticket.businessUnit)) {
            inc.affectedUnits.push(ticket.businessUnit);
          }
        } else if (actionType === 'COMPLETE') {
          if (ticket.createdBy !== user.userId && user.role !== 'CBQL' && user.role !== 'ADMIN') {
            throw new Error('FORBIDDEN');
          }
          newStatus = 'Completed';
          ticket.resolvedAt = nowIso;
        } else if (actionType === 'REOPEN') {
          if (ticket.createdBy !== user.userId && user.role !== 'CBQL' && user.role !== 'ADMIN') {
            throw new Error('FORBIDDEN');
          }
          if (!content) throw new Error('REOPEN_REASON_REQUIRED');
          newStatus = 'Reopened';
          ticket.resolvedAt = undefined;
        } else {
          throw new Error('INVALID_ACTION');
        }

        ticket.status = newStatus;
        ticket.updatedAt = nowIso;

        const historyEntry = repo.appendRequestHistory(draft, {
          requestId: ticket.requestId,
          actionType: actionType as SupportRequest['status'] extends never ? never : any,
          oldStatus,
          newStatus,
          actionBy: user.userId,
          actionByName: user.displayName,
          actionRole: user.role,
          actionContent:
            visibility === 'internal'
              ? content
              : redactSensitiveText(content || `Cập nhật trạng thái: ${newStatus}`),
          visibility,
          attachmentReference: attachmentName,
        });

        // Generate event-driven notifications (no PII)
        if (actionType === 'REQUEST_INFO') {
          repo.pushNotification(draft, {
            eventType: 'CLARIFICATION_REQUESTED',
            category: 'request',
            title: `Yêu cầu ${ticket.requestId} cần bổ sung thông tin`,
            summary: `${user.displayName} đã yêu cầu ĐVKD bổ sung dữ liệu.`,
            recordId: ticket.requestId,
            targetView: 'requests',
            recipientId: ticket.createdBy,
            dedupKey: `${ticket.requestId}:CLARIFY:${historyEntry.historyId}`,
          });
        } else if (actionType === 'RESPOND') {
          repo.pushNotification(draft, {
            eventType: 'RESPONSE_PUBLISHED',
            category: 'request',
            title: `Yêu cầu ${ticket.requestId} đã có phản hồi từ HO`,
            summary: `Đầu mối ${ticket.ownerId} đã phản hồi. Vui lòng kiểm tra và xác nhận hoàn tất.`,
            recordId: ticket.requestId,
            targetView: 'requests',
            recipientId: ticket.createdBy,
            dedupKey: `${ticket.requestId}:RESPOND:${historyEntry.historyId}`,
          });
        } else if (actionType === 'PROVIDE_INFO' || actionType === 'REOPEN') {
          repo.pushNotification(draft, {
            eventType: actionType === 'REOPEN' ? 'REQUEST_REOPENED' : 'INFO_PROVIDED',
            category: 'request',
            title:
              actionType === 'REOPEN'
                ? `Yêu cầu ${ticket.requestId} đã được mở lại`
                : `ĐVKD đã bổ sung thông tin cho ${ticket.requestId}`,
            summary: `${ticket.businessUnit} đã cập nhật yêu cầu.`,
            recordId: ticket.requestId,
            targetView: 'ho-workspace',
            recipientId: `OWNER:${ticket.ownerId}`,
            dedupKey: `${ticket.requestId}:${actionType}:${historyEntry.historyId}`,
          });
        }

        return { request: ticket, historyEntry };
      });

      res.json(updated);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'NOT_FOUND') res.status(404).json({ error: 'Không tìm thấy yêu cầu.' });
      else if (msg === 'FORBIDDEN') res.status(403).json({ error: 'Bạn không có quyền thực hiện thao tác này.' });
      else if (msg === 'CONTENT_REQUIRED') res.status(400).json({ error: 'Vui lòng nhập nội dung.' });
      else if (msg === 'REOPEN_REASON_REQUIRED') res.status(400).json({ error: 'Vui lòng nêu rõ lý do mở lại yêu cầu.' });
      else if (msg === 'INVALID_OWNER') res.status(400).json({ error: 'Đầu mối chuyển tiếp không hợp lệ.' });
      else res.status(400).json({ error: 'Không thể cập nhật trạng thái yêu cầu.' });
    }
  });

  // Incidents (FR-05)
  router.get('/incidents', attachOptionalUser, (req: AuthedRequest, res) => {
    const store = repo.getSnapshot();
    const isHo = req.user && ['SUPPORT_OWNER', 'BDM', 'ADMIN', 'PTKD', 'MANAGEMENT'].includes(req.user.role);

    const visibleIncidents = store.incidents
      .filter((i) => isHo || (i.status !== 'Detected' && i.status !== 'Verifying'))
      .map((inc) => ({
        ...inc,
        title: redactSensitiveText(inc.title),
        symptom: redactSensitiveText(inc.symptom),
        publicMessage: redactSensitiveText(inc.publicMessage),
        isSubscribed: req.user ? inc.subscriberUserIds.includes(req.user.userId) : false,
        subscriberUserIds: [], // never expose subscriber user IDs
        affectedUnitCount: inc.affectedUnits.length,
        linkedRequestCount: store.incidentLinks.filter((l) => l.incidentId === inc.incidentId).length,
      }));

    res.json({ incidents: visibleIncidents, owners: store.routingOwners });
  });

  router.post('/incidents/:incidentId/subscribe', requireAuth, async (req: AuthedRequest, res) => {
    try {
      const user = req.user!;
      const incidentId = String(req.params.incidentId);
      const result = await repo.mutate((draft) => {
        const inc = draft.incidents.find((i) => i.incidentId === incidentId);
        if (!inc) throw new Error('NOT_FOUND');
        if (!inc.subscriberUserIds.includes(user.userId)) {
          inc.subscriberUserIds.push(user.userId);
        }
        if (!inc.affectedUnits.includes(user.businessUnit)) {
          inc.affectedUnits.push(user.businessUnit);
        }
        return {
          incidentId: inc.incidentId,
          affectedUnitCount: inc.affectedUnits.length,
          isSubscribed: true,
        };
      });
      res.json(result);
    } catch {
      res.status(404).json({ error: 'Không tìm thấy sự cố.' });
    }
  });

  router.post('/incidents', requireRole(['SUPPORT_OWNER', 'BDM', 'ADMIN']), async (req: AuthedRequest, res) => {
    const user = req.user!;
    const title = redactSensitiveText(String(req.body?.title || '').trim());
    const product = req.body?.product as ProductCode;
    const processStep = String(req.body?.processStep || '').trim();
    const errorCode = String(req.body?.errorCode || '').trim().toUpperCase();
    const symptom = redactSensitiveText(String(req.body?.symptom || '').trim());
    const ownerId = String(req.body?.ownerId || 'OWN-04');
    const publicMessage = redactSensitiveText(String(req.body?.publicMessage || '').trim());

    if (!title || !product || !symptom) {
      res.status(400).json({ error: 'Vui lòng nhập tiêu đề, sản phẩm và mô tả triệu chứng sự cố.' });
      return;
    }

    const inc = await repo.mutate((draft) => {
      draft.incidentSeq += 1;
      const nowIso = new Date().toISOString();
      const record = {
        incidentId: `INC-2026-${String(draft.incidentSeq).padStart(3, '0')}`,
        title,
        product,
        processStep: processStep || 'Vận hành hệ thống',
        errorCode: errorCode || 'N/A',
        symptom,
        status: 'Verifying' as IncidentStatus,
        ownerId,
        detectedAt: nowIso,
        affectedUnits: [user.businessUnit],
        subscriberUserIds: [user.userId],
        publicMessage: publicMessage || 'Đầu mối HO đang xác minh phạm vi ảnh hưởng.',
        nextUpdateAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        updates: [
          {
            updateId: `INC-U-${Date.now()}`,
            message: 'Khởi tạo hồ sơ sự cố và bắt đầu xác minh.',
            postedBy: user.displayName,
            postedAt: nowIso,
          },
        ],
      };
      draft.incidents.unshift(record);
      repo.pushAudit(draft, user, 'CREATE_INCIDENT', 'INCIDENT_MASTER', record.incidentId, `Tạo sự cố ${record.incidentId}`);
      return record;
    });

    res.status(201).json({ incident: inc });
  });

  router.post('/incidents/:incidentId/action', requireRole(['SUPPORT_OWNER', 'BDM', 'ADMIN']), async (req: AuthedRequest, res) => {
    try {
      const user = req.user!;
      const incidentId = String(req.params.incidentId);
      const nextStatus = req.body?.status as IncidentStatus | undefined;
      const updateMessage = redactSensitiveText(String(req.body?.message || '').trim());
      const publicMessage = req.body?.publicMessage
        ? redactSensitiveText(String(req.body.publicMessage).trim())
        : undefined;

      const updated = await repo.mutate((draft) => {
        const inc = draft.incidents.find((i) => i.incidentId === incidentId);
        if (!inc) throw new Error('NOT_FOUND');
        const nowIso = new Date().toISOString();

        if (nextStatus) {
          inc.status = nextStatus;
          if (nextStatus === 'Confirmed' && !inc.confirmedAt) inc.confirmedAt = nowIso;
          if ((nextStatus === 'Resolved' || nextStatus === 'Closed') && !inc.resolvedAt) {
            inc.resolvedAt = nowIso;
            // Per Acceptance Criterion #13: Resolving an incident does NOT auto-close linked individual requests!
          }
        }
        if (publicMessage !== undefined) {
          inc.publicMessage = publicMessage;
        }
        if (updateMessage) {
          const upd = {
            updateId: `INC-U-${Date.now()}`,
            message: updateMessage,
            postedBy: user.displayName,
            postedAt: nowIso,
          };
          inc.updates.push(upd);
          repo.pushNotification(draft, {
            eventType: 'INCIDENT_UPDATED',
            category: 'incident',
            title: `Cập nhật sự cố ${inc.incidentId}: ${inc.title}`,
            summary: updateMessage,
            recordId: inc.incidentId,
            targetView: 'incidents',
            recipientId: 'ALL',
            dedupKey: `${inc.incidentId}:${upd.updateId}`,
          });
        }
        inc.nextUpdateAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
        repo.pushAudit(draft, user, 'UPDATE_INCIDENT', 'INCIDENT_MASTER', inc.incidentId, `Cập nhật sự cố (${inc.status}).`);
        return inc;
      });

      res.json({ incident: updated });
    } catch {
      res.status(404).json({ error: 'Không tìm thấy sự cố.' });
    }
  });

  // Notifications (FR-06)
  router.get('/notifications', requireAuth, (req: AuthedRequest, res) => {
    const store = repo.getSnapshot();
    const user = req.user!;
    const mine = store.notifications.filter((n) => {
      if (n.recipientId === 'ALL') return true;
      if (n.recipientId === user.userId) return true;
      if (n.recipientId === `ROLE:${user.role}`) return true;
      if (user.role === 'ADMIN' || user.role === 'BDM') return true;
      if (user.role === 'SUPPORT_OWNER' && n.recipientId === `OWNER:${user.assignedOwnerId || 'OWN-01'}`) {
        return true;
      }
      return false;
    });
    res.json({ notifications: mine });
  });

  router.post('/notifications/:id/read', requireAuth, async (req, res) => {
    const id = String(req.params.id);
    await repo.mutate((draft) => {
      const n = draft.notifications.find((item) => item.notificationId === id);
      if (n) n.isRead = true;
    });
    res.json({ ok: true });
  });

  // Knowledge Administration (FR-07)
  router.get('/admin/faqs', requireRole(['FAQ_OWNER', 'APPROVER', 'PTKD', 'ADMIN', 'SUPPORT_OWNER']), (_req, res) => {
    const store = repo.getSnapshot();
    res.json({
      faqs: store.faqs,
      versions: store.faqVersions,
      owners: store.routingOwners,
    });
  });

  router.post('/admin/faqs', requireRole(['FAQ_OWNER', 'PTKD', 'ADMIN', 'SUPPORT_OWNER']), async (req: AuthedRequest, res) => {
    const user = req.user!;
    const question = String(req.body?.question || '').trim();
    const answer = String(req.body?.answer || '').trim();
    const product = (req.body?.product || 'CC') as ProductCode;
    const category = String(req.body?.category || 'Chung').trim();
    const processStep = String(req.body?.processStep || 'Chung').trim();
    const contentType = (req.body?.contentType || 'Process') as FaqContentType;
    const source = String(req.body?.source || '').trim() || 'Dự thảo nội bộ ĐVKD';
    const validFrom = String(req.body?.validFrom || new Date().toISOString().slice(0, 10));
    const validTo = String(req.body?.validTo || '2027-12-31');
    const keywords = Array.isArray(req.body?.keywords)
      ? req.body.keywords.map(String)
      : String(req.body?.keywords || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
    const synonyms = Array.isArray(req.body?.synonyms)
      ? req.body.synonyms.map(String)
      : String(req.body?.synonyms || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
    const errorCodes = Array.isArray(req.body?.errorCodes)
      ? req.body.errorCodes.map(String)
      : String(req.body?.errorCodes || '')
          .split(',')
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean);
    const defaultOwnerId = String(req.body?.defaultOwnerId || 'OWN-05');

    if (!question || !answer) {
      res.status(400).json({ error: 'Vui lòng nhập đầy đủ câu hỏi và nội dung hướng dẫn.' });
      return;
    }

    const created = await repo.mutate((draft) => {
      const faqId = repo.nextFaqId(draft);
      const nowIso = new Date().toISOString();
      const newFaq: FaqRecord = {
        faqId,
        product,
        category,
        subCategory: category,
        processStep,
        contentType,
        question,
        keywords,
        synonyms,
        errorCodes,
        answer,
        ownerUnit: user.businessUnit,
        confirmStatus: 'Pending',
        publishStatus: 'Draft',
        approver: 'Chờ phê duyệt',
        approvedDate: '',
        source,
        versionCurrent: 1,
        validFrom,
        validTo,
        lastReviewedAt: nowIso.slice(0, 10),
        nextReviewAt: validTo,
        attachmentTitles: [],
        relatedFaqIds: [],
        defaultOwnerId,
        approvalChain: buildApprovalChain(contentType),
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      draft.faqs.unshift(newFaq);
      repo.pushAudit(draft, user, 'CREATE_FAQ_DRAFT', 'FAQ_MASTER', faqId, `Tạo bản nháp ${faqId}: ${question}`);
      return newFaq;
    });

    res.status(201).json({ faq: created });
  });

  router.post('/admin/faqs/:faqId/approve', requireRole(['FAQ_OWNER', 'APPROVER', 'PTKD', 'ADMIN', 'SUPPORT_OWNER']), async (req: AuthedRequest, res) => {
    try {
      const user = req.user!;
      const faqId = String(req.params.faqId);
      const comment = String(req.body?.comment || '').trim();

      const updated = await repo.mutate((draft) => {
        const faq = draft.faqs.find((f) => f.faqId === faqId);
        if (!faq) throw new Error('NOT_FOUND');

        const nextStep = faq.approvalChain.find((s) => s.status === 'Pending');
        if (!nextStep) throw new Error('NO_PENDING_STEP');

        if (user.role !== 'ADMIN' && user.role !== nextStep.requiredRole) {
          throw new Error(`ROLE_MISMATCH:${nextStep.requiredRole}`);
        }

        const nowDay = new Date().toISOString().slice(0, 10);
        nextStep.status = 'Approved';
        nextStep.actedBy = user.displayName;
        nextStep.actedAt = nowDay;
        nextStep.comment = comment || undefined;

        const allApproved = faq.approvalChain.every((s) => s.status === 'Approved');
        faq.publishStatus = allApproved ? 'Approved' : 'In Review';
        if (allApproved) {
          faq.confirmStatus = 'Confirmed';
          faq.approver = user.displayName;
          faq.approvedDate = nowDay;
        }
        faq.updatedAt = new Date().toISOString();

        repo.pushAudit(
          draft,
          user,
          'APPROVE_FAQ_STEP',
          'FAQ_MASTER',
          faqId,
          `Phê duyệt bước ${nextStep.stepOrder} (${nextStep.requiredRole}) cho ${faqId}.`,
        );
        return faq;
      });

      res.json({ faq: updated });
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'NOT_FOUND') res.status(404).json({ error: 'Không tìm thấy FAQ.' });
      else if (msg === 'NO_PENDING_STEP') res.status(400).json({ error: 'FAQ này đã hoàn tất tất cả các cấp phê duyệt.' });
      else if (msg.startsWith('ROLE_MISMATCH:')) {
        const reqRole = msg.split(':')[1];
        res.status(403).json({ error: `Bước phê duyệt hiện tại yêu cầu vai trò ${reqRole} (hoặc ADMIN).` });
      } else res.status(400).json({ error: 'Không thể phê duyệt FAQ.' });
    }
  });

  router.post('/admin/faqs/:faqId/publish', requireRole(['PTKD', 'ADMIN']), async (req: AuthedRequest, res) => {
    try {
      const user = req.user!;
      const faqId = String(req.params.faqId);
      const newAnswer = req.body?.answer ? String(req.body.answer).trim() : undefined;
      const changeReason = String(req.body?.changeReason || '').trim() || 'Phát hành phiên bản đã phê duyệt';

      const updated = await repo.mutate((draft) => {
        const faq = draft.faqs.find((f) => f.faqId === faqId);
        if (!faq) throw new Error('NOT_FOUND');

        const allApproved = faq.approvalChain.every((s) => s.status === 'Approved');
        if (!allApproved) throw new Error('APPROVAL_INCOMPLETE');

        const nowIso = new Date().toISOString();
        const priorVersions = draft.faqVersions.filter((v) => v.faqId === faqId);
        for (const v of priorVersions) {
          if (v.publishStatus === 'Published') v.publishStatus = 'Superseded';
        }

        if (faq.publishStatus === 'Published' || priorVersions.length > 0) {
          faq.versionCurrent += 1;
        }
        if (newAnswer) faq.answer = newAnswer;
        faq.publishStatus = 'Published';
        faq.confirmStatus = 'Confirmed';
        faq.lastReviewedAt = nowIso.slice(0, 10);
        faq.updatedAt = nowIso;

        draft.faqVersions.push({
          versionId: `FAQV-${faqId.replace('FAQ-', '')}-${faq.versionCurrent}`,
          faqId,
          versionNumber: faq.versionCurrent,
          question: faq.question,
          answer: faq.answer,
          confirmStatus: faq.confirmStatus,
          publishStatus: 'Published',
          source: faq.source,
          validFrom: faq.validFrom,
          validTo: faq.validTo,
          changedBy: user.displayName,
          changeReason,
          createdAt: nowIso,
        });

        repo.pushNotification(draft, {
          eventType: 'FAQ_PUBLISHED',
          category: 'knowledge',
          title: `Đã ban hành ${faqId} (v${faq.versionCurrent})`,
          summary: faq.question,
          recordId: faqId,
          targetView: 'faq-detail',
          recipientId: 'ALL',
          dedupKey: `${faqId}:PUBLISH:V${faq.versionCurrent}`,
        });

        repo.pushAudit(draft, user, 'PUBLISH_FAQ', 'FAQ_MASTER', faqId, `Phát hành ${faqId} phiên bản v${faq.versionCurrent}.`);
        return faq;
      });

      res.json({ faq: updated });
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'APPROVAL_INCOMPLETE') {
        res.status(400).json({ error: 'Cần hoàn tất đầy đủ các cấp phê duyệt trước khi phát hành.' });
      } else {
        res.status(404).json({ error: 'Không tìm thấy FAQ.' });
      }
    }
  });

  router.post('/admin/faqs/:faqId/retire', requireRole(['PTKD', 'ADMIN']), async (req: AuthedRequest, res) => {
    try {
      const user = req.user!;
      const faqId = String(req.params.faqId);
      const updated = await repo.mutate((draft) => {
        const faq = draft.faqs.find((f) => f.faqId === faqId);
        if (!faq) throw new Error('NOT_FOUND');
        faq.confirmStatus = 'Expired';
        faq.publishStatus = 'Retired';
        faq.validTo = new Date().toISOString().slice(0, 10);
        faq.updatedAt = new Date().toISOString();
        repo.pushAudit(draft, user, 'RETIRE_FAQ', 'FAQ_MASTER', faqId, `Ngừng hiệu lực ${faqId} (giữ lại lịch sử kiểm toán).`);
        return faq;
      });
      res.json({ faq: updated });
    } catch {
      res.status(404).json({ error: 'Không tìm thấy FAQ.' });
    }
  });

  // CSV Import Preview & Duplicate/Conflict Detection (FR-07)
  router.post('/admin/faqs/import-preview', requireRole(['FAQ_OWNER', 'PTKD', 'ADMIN']), (req, res) => {
    const csvText = String(req.body?.csvText || '').trim();
    if (!csvText) {
      res.status(400).json({ error: 'Vui lòng dán hoặc tải nội dung CSV để kiểm tra.' });
      return;
    }

    const store = repo.getSnapshot();
    const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
    if (lines.length < 2) {
      res.status(400).json({ error: 'File CSV cần có dòng tiêu đề và ít nhất 1 dòng dữ liệu.' });
      return;
    }

    const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
    const rows = lines.slice(1).map((line, idx) => {
      const cols = line.split(',').map((c) => c.trim());
      const rowObj: Record<string, string> = {};
      headers.forEach((h, i) => {
        rowObj[h] = cols[i] || '';
      });

      const question = rowObj['question'] || rowObj['cau_hoi'] || '';
      const answer = rowObj['answer'] || rowObj['tra_loi'] || '';
      const product = (rowObj['product'] || rowObj['san_pham'] || 'CC') as ProductCode;
      const processStep = rowObj['process_step'] || rowObj['buoc_nghiep_vu'] || 'Chung';

      const errors: string[] = [];
      if (!question) errors.push('Thiếu câu hỏi (question)');
      if (!answer) errors.push('Thiếu câu trả lời (answer)');
      if (!['CC', 'UPL', 'OD', 'JarvisX/IT', 'Chung ĐVKD'].includes(product)) {
        errors.push(`Sản phẩm không hợp lệ: ${product}`);
      }

      const normQ = normalizeVietnamese(question);
      const duplicate = store.faqs.find(
        (f) =>
          normalizeVietnamese(f.question) === normQ ||
          (normQ.length > 15 && normalizeVietnamese(f.question).includes(normQ.slice(0, 20))),
      );

      return {
        rowNumber: idx + 2,
        product,
        processStep,
        question,
        answer,
        errors,
        duplicateFaqId: duplicate?.faqId || null,
        duplicateQuestion: duplicate?.question || null,
        valid: errors.length === 0,
      };
    });

    res.json({ rows });
  });

  router.post('/admin/faqs/import-commit', requireRole(['PTKD', 'ADMIN']), async (req: AuthedRequest, res) => {
    const user = req.user!;
    const rows = Array.isArray(req.body?.rows) ? req.body.rows : [];
    const validRows = rows.filter((r: any) => r.question && r.answer);
    if (validRows.length === 0) {
      res.status(400).json({ error: 'Không có dòng hợp lệ để nhập.' });
      return;
    }

    const imported = await repo.mutate((draft) => {
      const createdIds: string[] = [];
      const nowIso = new Date().toISOString();
      for (const r of validRows) {
        const faqId = repo.nextFaqId(draft);
        draft.faqs.unshift({
          faqId,
          product: r.product || 'CC',
          category: r.processStep || 'Chung',
          subCategory: r.processStep || 'Chung',
          processStep: r.processStep || 'Chung',
          contentType: 'Process',
          question: String(r.question),
          keywords: [],
          synonyms: [],
          errorCodes: [],
          answer: String(r.answer),
          ownerUnit: user.businessUnit,
          confirmStatus: 'Pending',
          publishStatus: 'Draft',
          approver: 'Chờ phê duyệt',
          approvedDate: '',
          source: 'Import CSV',
          versionCurrent: 1,
          validFrom: nowIso.slice(0, 10),
          validTo: '2027-12-31',
          lastReviewedAt: nowIso.slice(0, 10),
          nextReviewAt: '2027-06-30',
          attachmentTitles: [],
          relatedFaqIds: [],
          defaultOwnerId: 'OWN-05',
          approvalChain: buildApprovalChain('Process'),
          createdAt: nowIso,
          updatedAt: nowIso,
        });
        createdIds.push(faqId);
      }
      repo.pushAudit(draft, user, 'IMPORT_FAQS_CSV', 'FAQ_MASTER', createdIds.join(','), `Nhập ${createdIds.length} FAQ nháp từ CSV.`);
      return createdIds;
    });

    res.status(201).json({ importedCount: imported.length, createdIds: imported });
  });

  // Routing Administration (8 owners only + effective-dated rules)
  router.get('/admin/routing', requireRole(['ADMIN', 'BDM', 'PTKD']), (_req, res) => {
    const store = repo.getSnapshot();
    res.json({
      owners: store.routingOwners,
      rules: store.routingRules,
    });
  });

  router.put('/admin/routing-owners/:ownerId', requireRole(['ADMIN', 'BDM']), async (req: AuthedRequest, res) => {
    try {
      const user = req.user!;
      const ownerId = String(req.params.ownerId);
      const ownerName = String(req.body?.ownerName || '').trim();
      const ownerUnit = String(req.body?.ownerUnit || '').trim();
      const contactChannel = String(req.body?.contactChannel || '').trim();
      const isPilotPlaceholder = Boolean(req.body?.isPilotPlaceholder);

      const updated = await repo.mutate((draft) => {
        const owner = draft.routingOwners.find((o) => o.ownerId === ownerId);
        if (!owner) throw new Error('NOT_FOUND');
        const before = { ...owner };
        if (ownerName) owner.ownerName = ownerName;
        if (ownerUnit) owner.ownerUnit = ownerUnit;
        if (contactChannel) owner.contactChannel = contactChannel;
        owner.isPilotPlaceholder = isPilotPlaceholder;
        repo.pushAudit(draft, user, 'UPDATE_ROUTING_OWNER', 'ROUTING_MASTER', ownerId, `Cập nhật thông tin đầu mối ${ownerId}.`, before, owner);
        return owner;
      });
      res.json({ owner: updated });
    } catch {
      res.status(404).json({ error: 'Không tìm thấy đầu mối trong danh sách 8 đầu mối chuẩn.' });
    }
  });

  router.post('/admin/routing-rules', requireRole(['ADMIN', 'BDM']), async (req: AuthedRequest, res) => {
    try {
      const user = req.user!;
      const ownerId = String(req.body?.ownerId || '');
      const product = req.body?.product as ProductCode;
      const processStep = String(req.body?.processStep || '').trim();
      const issueType = req.body?.issueType as IssueType;
      const errorCodePattern = String(req.body?.errorCodePattern || '').trim().toUpperCase();
      const reasonTemplate = String(req.body?.reasonTemplate || '').trim();
      const requiredFields = Array.isArray(req.body?.requiredFields)
        ? req.body.requiredFields.map(String)
        : String(req.body?.requiredFields || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
      const priority = (req.body?.priority || 'Normal') as RequestPriority;

      if (!product || !processStep || !issueType || !ownerId || !reasonTemplate) {
        res.status(400).json({ error: 'Vui lòng nhập đầy đủ thông tin quy tắc định tuyến.' });
        return;
      }

      const rule = await repo.mutate((draft) => {
        if (!draft.routingOwners.some((o) => o.ownerId === ownerId)) {
          throw new Error('INVALID_OWNER');
        }
        const newRule: RoutingRule = {
          ruleId: `RUL-${String(draft.routingRules.length + 1).padStart(3, '0')}`,
          product,
          processStep,
          issueType,
          errorCodePattern,
          ownerId,
          requiredFields,
          priority,
          reasonTemplate,
          activeFlag: true,
          effectiveFrom: new Date().toISOString().slice(0, 10),
          effectiveTo: '2027-12-31',
          ruleVersion: 1,
        };
        draft.routingRules.unshift(newRule);
        repo.pushAudit(draft, user, 'CREATE_ROUTING_RULE', 'ROUTING_RULES', newRule.ruleId, `Tạo quy tắc ${newRule.ruleId} -> ${ownerId}.`);
        return newRule;
      });
      res.status(201).json({ rule });
    } catch (err) {
      if (err instanceof Error && err.message === 'INVALID_OWNER') {
        res.status(400).json({ error: 'Chỉ được phép định tuyến đến 1 trong 8 đầu mối đã phê duyệt.' });
        return;
      }
      res.status(500).json({ error: 'Không thể tạo quy tắc định tuyến.' });
    }
  });

  // User & Role Administration (ADMIN only)
  router.get('/admin/users', requireRole(['ADMIN']), (_req, res) => {
    const store = repo.getSnapshot();
    res.json({
      users: store.users.map((u) => ({
        ...repo.sanitizeUser(u),
        hasPassword: Boolean(u.passwordHash),
      })),
      owners: store.routingOwners,
    });
  });

  router.post('/admin/users', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
    try {
      const actor = req.user!;
      const displayName = String(req.body?.displayName || '').trim();
      const email = String(req.body?.email || '').trim().toLowerCase();
      const businessUnit = String(req.body?.businessUnit || '').trim();
      const channel = String(req.body?.channel || '').trim() || 'Bán lẻ';
      const role = req.body?.role as Role;
      const assignedOwnerId = req.body?.assignedOwnerId ? String(req.body.assignedOwnerId) : undefined;
      const password = String(req.body?.password || '');

      if (!displayName || !email || !businessUnit || !role || password.length < 6) {
        res.status(400).json({ error: 'Vui lòng nhập đầy đủ họ tên, email, đơn vị, vai trò và mật khẩu (>= 6 ký tự).' });
        return;
      }

      const { hash, salt } = hashPassword(password);
      const created = await repo.mutate((draft) => {
        if (draft.users.some((u) => u.email.toLowerCase() === email)) {
          throw new Error('EMAIL_EXISTS');
        }
        const newUser = {
          userId: `USR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
          displayName,
          email,
          businessUnit,
          channel,
          role,
          assignedOwnerId: role === 'SUPPORT_OWNER' ? assignedOwnerId || 'OWN-01' : undefined,
          activeFlag: true,
          accessScope: scopeForRole(role),
          passwordHash: hash,
          passwordSalt: salt,
        };
        draft.users.push(newUser);
        repo.pushAudit(draft, actor, 'CREATE_USER', 'USER_MASTER', newUser.userId, `Tạo tài khoản ${email} (${role}).`);
        return repo.sanitizeUser(newUser);
      });
      res.status(201).json({ user: created });
    } catch (err) {
      if (err instanceof Error && err.message === 'EMAIL_EXISTS') {
        res.status(409).json({ error: 'Email đã tồn tại.' });
        return;
      }
      res.status(500).json({ error: 'Không thể tạo tài khoản.' });
    }
  });

  router.put('/admin/users/:userId', requireRole(['ADMIN']), async (req: AuthedRequest, res) => {
    try {
      const actor = req.user!;
      const userId = String(req.params.userId);
      const role = req.body?.role as Role | undefined;
      const activeFlag = req.body?.activeFlag as boolean | undefined;
      const assignedOwnerId = req.body?.assignedOwnerId as string | undefined;
      const newPassword = req.body?.password ? String(req.body.password) : undefined;

      const updated = await repo.mutate((draft) => {
        const target = draft.users.find((u) => u.userId === userId);
        if (!target) throw new Error('NOT_FOUND');
        if (role) {
          target.role = role;
          target.accessScope = scopeForRole(role);
        }
        if (typeof activeFlag === 'boolean') target.activeFlag = activeFlag;
        if (assignedOwnerId !== undefined) target.assignedOwnerId = assignedOwnerId || undefined;
        if (newPassword && newPassword.length >= 6) {
          const { hash, salt } = hashPassword(newPassword);
          target.passwordHash = hash;
          target.passwordSalt = salt;
        }
        repo.pushAudit(draft, actor, 'UPDATE_USER', 'USER_MASTER', userId, `Cập nhật phân quyền/trạng thái cho ${target.email}.`);
        return repo.sanitizeUser(target);
      });
      res.json({ user: updated });
    } catch {
      res.status(404).json({ error: 'Không tìm thấy tài khoản.' });
    }
  });

  // Audit Log
  router.get('/admin/audit', requireRole(['ADMIN', 'PTKD', 'BDM', 'MANAGEMENT']), (_req, res) => {
    const store = repo.getSnapshot();
    res.json({ auditLogs: store.auditLogs.slice(0, 100) });
  });

  // Management Dashboard (FR-08) — Reconciled live to underlying records
  router.get('/dashboard', requireRole(['MANAGEMENT', 'BDM', 'PTKD', 'ADMIN', 'CBQL']), (req: AuthedRequest, res) => {
    const store = repo.getSnapshot();
    const productFilter = String(req.query.product || 'ALL');
    const unitFilter = String(req.query.businessUnit || 'ALL');
    const ownerFilter = String(req.query.ownerId || 'ALL');

    const user = req.user!;
    // CBQL is restricted to their own business unit
    const effectiveUnit = user.role === 'CBQL' ? user.businessUnit : unitFilter;

    const filteredRequests = store.requests.filter((r) => {
      if (productFilter !== 'ALL' && r.product !== productFilter) return false;
      if (effectiveUnit !== 'ALL' && r.businessUnit !== effectiveUnit) return false;
      if (ownerFilter !== 'ALL' && r.ownerId !== ownerFilter) return false;
      return true;
    });

    const filteredSearches = store.searchLogs.filter((s) => {
      if (productFilter !== 'ALL' && s.productFilter !== 'ALL' && s.productFilter !== productFilter) return false;
      if (effectiveUnit !== 'ALL' && s.businessUnit !== effectiveUnit) return false;
      return true;
    });

    const filteredFeedbacks = store.faqFeedbacks.filter((fb) => {
      if (effectiveUnit !== 'ALL' && fb.businessUnit !== effectiveUnit) return false;
      return true;
    });

    const totalSearches = filteredSearches.length;
    const successfulSearches = filteredSearches.filter((s) => s.resultCount > 0).length;
    const searchSuccessRate = totalSearches > 0 ? Math.round((successfulSearches / totalSearches) * 100) : 0;

    const totalFeedbacks = filteredFeedbacks.length;
    const helpfulFeedbacks = filteredFeedbacks.filter((f) => f.outcome === 'helpful').length;
    const selfServiceRate = totalFeedbacks > 0 ? Math.round((helpfulFeedbacks / totalFeedbacks) * 100) : 0;

    const openBacklog = filteredRequests.filter(
      (r) => r.status !== 'Completed',
    ).length;

    const firstResponded = filteredRequests.filter((r) => Boolean(r.firstResponseAt));
    const avgFirstResponseMins =
      firstResponded.length > 0
        ? Math.round(
            firstResponded.reduce(
              (acc, r) =>
                acc + (new Date(r.firstResponseAt!).getTime() - new Date(r.createdAt).getTime()) / 60000,
              0,
            ) / firstResponded.length,
          )
        : 0;

    const completedReqs = filteredRequests.filter((r) => r.status === 'Completed' && r.resolvedAt);
    const avgResolutionMins =
      completedReqs.length > 0
        ? Math.round(
            completedReqs.reduce(
              (acc, r) => acc + (new Date(r.resolvedAt!).getTime() - new Date(r.createdAt).getTime()) / 60000,
              0,
            ) / completedReqs.length,
          )
        : 0;

    const slaEligible = filteredRequests.filter((r) => r.status === 'Completed' || new Date() > new Date(r.slaDueAt));
    const slaMet = slaEligible.filter((r) => {
      if (r.status === 'Completed' && r.resolvedAt) {
        return new Date(r.resolvedAt).getTime() <= new Date(r.slaDueAt).getTime();
      }
      return false;
    }).length;
    const slaComplianceRate = slaEligible.length > 0 ? Math.round((slaMet / slaEligible.length) * 100) : 100;

    const notRerouted = filteredRequests.filter((r) => r.ownerId === r.initialOwnerId).length;
    const firstTimeRoutingAccuracy =
      filteredRequests.length > 0 ? Math.round((notRerouted / filteredRequests.length) * 100) : 100;

    const reopenCount = store.requestHistory.filter(
      (h) => h.actionType === 'REOPEN' && filteredRequests.some((r) => r.requestId === h.requestId),
    ).length;
    const respondedOrCompleted = filteredRequests.filter(
      (r) => r.status === 'Responded' || r.status === 'Completed' || r.status === 'Reopened',
    ).length;
    const reopenRate = respondedOrCompleted > 0 ? Math.round((reopenCount / respondedOrCompleted) * 100) : 0;

    const byOwner = store.routingOwners.map((owner) => {
      const ownerReqs = filteredRequests.filter((r) => r.ownerId === owner.ownerId);
      const backlog = ownerReqs.filter((r) => r.status !== 'Completed').length;
      return {
        ownerId: owner.ownerId,
        ownerName: owner.ownerName,
        total: ownerReqs.length,
        backlog,
      };
    });

    const knowledgeGaps = filteredSearches
      .filter((s) => s.resultCount === 0)
      .slice(0, 8)
      .map((s) => ({
        query: s.query,
        product: s.productFilter,
        businessUnit: s.businessUnit,
        createdAt: s.createdAt,
      }));

    const faqHealth = {
      confirmedEffective: store.faqs.filter((f) => f.confirmStatus === 'Confirmed' && isFaqEffectiveNow(f)).length,
      pendingOrConflicting: store.faqs.filter(
        (f) => f.confirmStatus === 'Pending' || f.confirmStatus === 'Conflicting' || f.confirmStatus === 'Partially Confirmed',
      ).length,
      expiredOrRetired: store.faqs.filter((f) => f.confirmStatus === 'Expired' || f.publishStatus === 'Retired').length,
    };

    const availableUnits = Array.from(new Set(store.requests.map((r) => r.businessUnit)));

    res.json({
      computedAt: new Date().toISOString(),
      scopeUnit: effectiveUnit,
      availableUnits,
      owners: store.routingOwners,
      kpis: {
        totalSearches,
        searchSuccessRate,
        totalFeedbacks,
        selfServiceRate,
        totalRequests: filteredRequests.length,
        openBacklog,
        avgFirstResponseMins,
        avgResolutionMins,
        slaComplianceRate,
        firstTimeRoutingAccuracy,
        reopenRate,
        activeIncidents: store.incidents.filter((i) => i.status !== 'Closed' && i.status !== 'Resolved').length,
      },
      byOwner,
      knowledgeGaps,
      faqHealth,
      metricDefinitions: [
        {
          name: 'Tỷ lệ tìm kiếm thành công',
          formula: 'Số lượt tìm kiếm có >= 1 kết quả / Tổng lượt tìm kiếm ghi nhận',
        },
        {
          name: 'Tỷ lệ tự phục vụ (Self-service)',
          formula: 'Phản hồi xác nhận "Hữu ích" / Tổng phản hồi kết quả FAQ (không tính tìm kiếm thô)',
        },
        {
          name: 'Độ chính xác định tuyến lần đầu',
          formula: 'Yêu cầu giữ nguyên đầu mối ban đầu / Tổng yêu cầu đã phân công',
        },
        {
          name: 'Tuân thủ SLA',
          formula: 'Yêu cầu hoàn tất đúng hạn SLA / Tổng yêu cầu đủ điều kiện đo SLA',
        },
      ],
    });
  });

  // Google Sheets Pilot Data Snapshot (Role-restricted: least-privilege access per FR-09)
  router.get('/sheets/snapshot', requireRole(['ADMIN', 'PTKD', 'BDM', 'MANAGEMENT']), (_req, res) => {
    const store = repo.getSnapshot();

    const tables: Record<string, (string | number | boolean)[][]> = {
      FAQ_MASTER: [
        [
          'FAQ_ID',
          'PRODUCT',
          'CATEGORY',
          'PROCESS_STEP',
          'QUESTION',
          'ANSWER',
          'OWNER_UNIT',
          'CONFIRM_STATUS',
          'PUBLISH_STATUS',
          'VERSION_CURRENT',
          'VALID_FROM',
          'VALID_TO',
          'SOURCE',
        ],
        ...store.faqs.map((f) => [
          f.faqId,
          f.product,
          f.category,
          f.processStep,
          f.question,
          f.answer,
          f.ownerUnit,
          f.confirmStatus,
          f.publishStatus,
          f.versionCurrent,
          f.validFrom,
          f.validTo,
          f.source,
        ]),
      ],
      ROUTING_MASTER: [
        [
          'OWNER_ID',
          'OWNER_NAME',
          'OWNER_UNIT',
          'CONTACT_CHANNEL',
          'IS_PILOT_PLACEHOLDER',
          'ACTIVE_FLAG',
          'EFFECTIVE_FROM',
          'EFFECTIVE_TO',
        ],
        ...store.routingOwners.map((o) => [
          o.ownerId,
          o.ownerName,
          o.ownerUnit,
          o.contactChannel,
          o.isPilotPlaceholder,
          o.activeFlag,
          o.effectiveFrom,
          o.effectiveTo,
        ]),
      ],
      ROUTING_RULES: [
        [
          'RULE_ID',
          'PRODUCT',
          'PROCESS_STEP',
          'ISSUE_TYPE',
          'ERROR_CODE_PATTERN',
          'OWNER_ID',
          'PRIORITY',
          'ACTIVE_FLAG',
          'RULE_VERSION',
        ],
        ...store.routingRules.map((r) => [
          r.ruleId,
          r.product,
          r.processStep,
          r.issueType,
          r.errorCodePattern,
          r.ownerId,
          r.priority,
          r.activeFlag,
          r.ruleVersion,
        ]),
      ],
      SUPPORT_REQUESTS: [
        [
          'REQUEST_ID',
          'BUSINESS_UNIT',
          'CHANNEL',
          'PRODUCT',
          'PROCESS_STEP',
          'ISSUE_TYPE',
          'TITLE',
          'ERROR_CODE',
          'OWNER_ID',
          'STATUS',
          'PRIORITY',
          'SLA_DUE_AT',
          'CREATED_AT',
        ],
        ...store.requests.map((r) => [
          r.requestId,
          r.businessUnit,
          r.channel,
          r.product,
          r.processStep,
          r.issueType,
          redactSensitiveText(r.title),
          r.errorCode,
          r.ownerId,
          r.status,
          r.priority,
          r.slaDueAt,
          r.createdAt,
        ]),
      ],
      REQUEST_HISTORY: [
        [
          'HISTORY_ID',
          'REQUEST_ID',
          'ACTION_TYPE',
          'OLD_STATUS',
          'NEW_STATUS',
          'ACTION_ROLE',
          'VISIBILITY',
          'ACTION_TIMESTAMP',
        ],
        ...store.requestHistory.map((h) => [
          h.historyId,
          h.requestId,
          h.actionType,
          h.oldStatus || '',
          h.newStatus,
          h.actionRole,
          h.visibility,
          h.actionTimestamp,
        ]),
      ],
      INCIDENT_MASTER: [
        [
          'INCIDENT_ID',
          'TITLE',
          'PRODUCT',
          'PROCESS_STEP',
          'ERROR_CODE',
          'STATUS',
          'OWNER_ID',
          'AFFECTED_UNIT_COUNT',
          'DETECTED_AT',
        ],
        ...store.incidents.map((i) => [
          i.incidentId,
          redactSensitiveText(i.title),
          i.product,
          i.processStep,
          i.errorCode,
          i.status,
          i.ownerId,
          i.affectedUnits.length,
          i.detectedAt,
        ]),
      ],
    };

    res.json({
      generatedAt: new Date().toISOString(),
      tables,
    });
  });

  router.post('/sheets/audit-sync', requireRole(['ADMIN', 'PTKD', 'BDM']), async (req: AuthedRequest, res) => {
    const user = req.user!;
    const spreadsheetId = String(req.body?.spreadsheetId || '').trim();
    const action = String(req.body?.action || 'SYNC_TO_SHEETS').trim();
    const summary = String(req.body?.summary || 'Đồng bộ dữ liệu với Google Sheets').slice(0, 300);

    await repo.mutate((draft) => {
      repo.pushAudit(draft, user, action, 'GOOGLE_SHEETS', spreadsheetId || 'N/A', summary);
    });
    res.json({ ok: true });
  });

  return router;
}

import fs from 'fs';
import path from 'path';
import { createInitialStoreState, type StoreState, type StoredUser } from './seed.ts';
import { loadJarvisXFaqsFromMarkdown } from './faqImporter.ts';
import type {
  FaqRecord,
  RequestHistoryRecord,
  RoutingEvaluationResult,
  RoutingOwner,
  RoutingRule,
  SearchResultItem,
  SupportRequest,
  UserAccount,
} from '../shared/types.ts';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const STORE_PATH = path.join(DATA_DIR, 'onesupport_store.json');

export function normalizeVietnamese(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function isFaqEffectiveNow(faq: FaqRecord, referenceDate = new Date()): boolean {
  if (faq.publishStatus !== 'Published') return false;
  if (faq.confirmStatus === 'Expired') return false;
  const isoDay = referenceDate.toISOString().slice(0, 10);
  if (faq.validFrom && isoDay < faq.validFrom) return false;
  if (faq.validTo && isoDay > faq.validTo) return false;
  return true;
}

class OneSupportRepository {
  private state: StoreState;
  private writeQueue: Promise<unknown> = Promise.resolve();

  constructor() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(STORE_PATH)) {
      try {
        const raw = fs.readFileSync(STORE_PATH, 'utf-8');
        this.state = JSON.parse(raw) as StoreState;
        // Guarantee exactly 8 approved routing owners invariant
        if (!Array.isArray(this.state.routingOwners) || this.state.routingOwners.length !== 8) {
          this.state.routingOwners = createInitialStoreState().routingOwners;
          this.persistSync();
        }
      } catch {
        this.state = createInitialStoreState();
        this.persistSync();
      }
    } else {
      this.state = createInitialStoreState();
      this.persistSync();
    }
    this.ensureJarvisXFaqsMerged();
  }

  private ensureJarvisXFaqsMerged(): void {
    const imported = loadJarvisXFaqsFromMarkdown();
    if (imported.length === 0) return;
    const existingIds = new Set(this.state.faqs.map((f) => f.faqId));
    let changed = false;
    for (const faq of imported) {
      if (!existingIds.has(faq.faqId)) {
        this.state.faqs.push(faq);
        existingIds.add(faq.faqId);
        changed = true;
      }
    }
    if (this.state.faqSeq < 150) {
      this.state.faqSeq = 150;
      changed = true;
    }
    if (changed) {
      this.persistSync();
    }
  }

  public nextFaqId(draft: StoreState): string {
    const existingIds = new Set(draft.faqs.map((f) => f.faqId));
    let candidate = '';
    do {
      draft.faqSeq += 1;
      candidate = `FAQ-${String(draft.faqSeq).padStart(4, '0')}`;
    } while (existingIds.has(candidate));
    return candidate;
  }

  private persistSync(): void {
    const tmpPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(this.state, null, 2), 'utf-8');
    fs.renameSync(tmpPath, STORE_PATH);
  }

  // Serializes all mutations to guarantee atomic ID generation & concurrency-safe writes
  public async mutate<T>(fn: (draft: StoreState) => T | Promise<T>): Promise<T> {
    const task = this.writeQueue.then(async () => {
      const result = await fn(this.state);
      // Enforce invariant: strictly 8 approved support owners, no 9th or "Other" queue
      if (this.state.routingOwners.length !== 8) {
        throw new Error('Vi phạm quy tắc hệ thống: Danh mục đầu mối phải có đúng 8 đầu mối được phê duyệt.');
      }
      this.persistSync();
      return result;
    });
    this.writeQueue = task.catch(() => undefined);
    return task;
  }

  public getSnapshot(): StoreState {
    return this.state;
  }

  public sanitizeUser(user: StoredUser): UserAccount {
    const { passwordHash: _ph, passwordSalt: _ps, ...safe } = user;
    return safe;
  }

  public searchFaqs(params: {
    query?: string;
    product?: string;
    category?: string;
    confirmStatus?: string;
    onlyEffective?: boolean;
    includeUnpublished?: boolean;
  }): SearchResultItem[] {
    const rawQuery = (params.query || '').trim();
    const normQuery = normalizeVietnamese(rawQuery);
    const tokens = normQuery.split(/[\s,.;:/]+/).filter((t) => t.length >= 2);

    const candidates = this.state.faqs.filter((faq) => {
      if (!params.includeUnpublished && faq.publishStatus !== 'Published' && faq.publishStatus !== 'Retired' && faq.publishStatus !== 'In Review') {
        return false;
      }
      if (params.product && params.product !== 'ALL' && faq.product !== params.product) {
        return false;
      }
      if (params.category && params.category !== 'ALL' && faq.category !== params.category) {
        return false;
      }
      if (params.confirmStatus && params.confirmStatus !== 'ALL' && faq.confirmStatus !== params.confirmStatus) {
        return false;
      }
      if (params.onlyEffective && !isFaqEffectiveNow(faq)) {
        return false;
      }
      return true;
    });

    if (!normQuery) {
      const sorted = [...candidates].sort((a, b) => {
        const aConfirmed = a.confirmStatus === 'Confirmed' && isFaqEffectiveNow(a) ? 1 : 0;
        const bConfirmed = b.confirmStatus === 'Confirmed' && isFaqEffectiveNow(b) ? 1 : 0;
        if (bConfirmed !== aConfirmed) return bConfirmed - aConfirmed;
        return a.faqId.localeCompare(b.faqId);
      });
      return sorted.map((faq) => ({
        faq,
        score: faq.confirmStatus === 'Confirmed' && isFaqEffectiveNow(faq) ? 80 : 40,
        matchedReasons: [`Nhóm: ${faq.category}`],
        confidence: 'medium' as const,
        isEffectiveNow: isFaqEffectiveNow(faq),
      }));
    }

    const scored: SearchResultItem[] = [];

    for (const faq of candidates) {
      let score = 0;
      const reasons = new Set<string>();

      const normQuestion = normalizeVietnamese(faq.question);
      const normAnswer = normalizeVietnamese(faq.answer);
      const normCategory = normalizeVietnamese(`${faq.category} ${faq.subCategory} ${faq.processStep} ${faq.ownerUnit}`);
      const normProduct = normalizeVietnamese(faq.product);
      const normNotes = normalizeVietnamese(faq.notes || '');
      const normCodes = faq.errorCodes.map((c) => normalizeVietnamese(c));
      const normKeywords = faq.keywords.map((k) => normalizeVietnamese(k));
      const normSynonyms = faq.synonyms.map((s) => normalizeVietnamese(s));

      // Exact error code match
      for (const code of normCodes) {
        if (code && (normQuery === code || normQuery.includes(code))) {
          score += 120;
          reasons.add(`Khớp mã lỗi: ${faq.errorCodes.find((e) => normalizeVietnamese(e) === code) || code}`);
        }
      }

      // Exact or substring question match
      if (normQuestion.includes(normQuery)) {
        score += 90;
        reasons.add('Khớp câu hỏi chính tắc');
      }

      // Synonym match
      for (const syn of normSynonyms) {
        if (syn && (normQuery.includes(syn) || syn.includes(normQuery))) {
          score += 75;
          reasons.add(`Khớp từ đồng nghĩa: "${syn}"`);
        }
      }

      // Keyword match
      for (const kw of normKeywords) {
        if (kw && (normQuery.includes(kw) || kw.includes(normQuery))) {
          score += 60;
          reasons.add(`Khớp từ khóa: ${kw}`);
        }
      }

      // Token-level matches
      let tokenHits = 0;
      for (const token of tokens) {
        if (normCodes.some((c) => c.includes(token))) {
          score += 45;
          tokenHits++;
          reasons.add(`Khớp mã lỗi chứa "${token}"`);
        } else if (normQuestion.includes(token)) {
          score += 22;
          tokenHits++;
          reasons.add(`Khớp từ khóa tiêu đề: "${token}"`);
        } else if (normKeywords.some((k) => k.includes(token))) {
          score += 20;
          tokenHits++;
          reasons.add(`Khớp từ khóa: "${token}"`);
        } else if (normSynonyms.some((s) => s.includes(token))) {
          score += 18;
          tokenHits++;
          reasons.add(`Khớp từ đồng nghĩa`);
        } else if (normCategory.includes(token) || normProduct.includes(token)) {
          score += 15;
          tokenHits++;
          reasons.add(`Khớp sản phẩm/bước nghiệp vụ: ${faq.product} · ${faq.processStep}`);
        } else if (normAnswer.includes(token)) {
          score += 8;
          tokenHits++;
          reasons.add('Khớp nội dung hướng dẫn');
        } else if (normNotes.includes(token)) {
          score += 6;
          tokenHits++;
          reasons.add('Khớp ghi chú vận hành');
        }
      }

      if (score > 0 && (tokenHits > 0 || score >= 60)) {
        const effective = isFaqEffectiveNow(faq);
        // Slightly prioritize currently confirmed & effective answers, while keeping expired/pending visible with clear warning
        if (faq.confirmStatus === 'Confirmed' && effective) {
          score += 12;
        }
        const confidence: 'high' | 'medium' | 'low' =
          score >= 85 ? 'high' : score >= 40 ? 'medium' : 'low';

        scored.push({
          faq,
          score,
          matchedReasons: Array.from(reasons).slice(0, 3),
          confidence,
          isEffectiveNow: effective,
        });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored;
  }

  public evaluateRouting(input: {
    product?: string;
    processStep?: string;
    issueType?: string;
    errorCode?: string;
    clarifiedOwnerId?: string;
  }): RoutingEvaluationResult {
    const ownersById = new Map<string, RoutingOwner>(
      this.state.routingOwners.map((o) => [o.ownerId, o]),
    );

    const today = new Date().toISOString().slice(0, 10);
    const activeRules = this.state.routingRules.filter(
      (r) => r.activeFlag && r.effectiveFrom <= today && r.effectiveTo >= today,
    );

    if (!input.product || !input.processStep || !input.issueType) {
      const missingInputs: string[] = [];
      if (!input.product) missingInputs.push('Sản phẩm (CC / UPL / OD / JarvisX/IT)');
      if (!input.processStep) missingInputs.push('Bước nghiệp vụ');
      if (!input.issueType) missingInputs.push('Loại vấn đề');

      return {
        status: 'missing_data',
        reason: 'Cần bổ sung đủ thông tin phân loại để hệ thống xác định chính xác 1 trong 8 đầu mối được phê duyệt.',
        requiredFields: [],
        priority: 'Normal',
        missingInputs,
      };
    }

    const normError = normalizeVietnamese(input.errorCode || '');

    // 1. Check error code specific rule first
    let matchedRule: RoutingRule | undefined;
    if (normError) {
      matchedRule = activeRules.find((r) => {
        if (!r.errorCodePattern || r.isFallback) return false;
        const pat = normalizeVietnamese(r.errorCodePattern).replace('*', '');
        return (
          r.product === input.product &&
          normError.startsWith(pat)
        );
      });
    }

    // 2. Exact match on product + processStep + issueType
    if (!matchedRule) {
      matchedRule = activeRules.find(
        (r) =>
          !r.isFallback &&
          r.product === input.product &&
          r.processStep === input.processStep &&
          r.issueType === input.issueType,
      );
    }

    // 3. Ambiguous rule handling
    if (matchedRule && matchedRule.clarifyingOptions && matchedRule.clarifyingOptions.length > 0) {
      if (input.clarifiedOwnerId && ownersById.has(input.clarifiedOwnerId)) {
        const chosenOption = matchedRule.clarifyingOptions.find(
          (opt) => opt.ownerId === input.clarifiedOwnerId,
        );
        const owner = ownersById.get(input.clarifiedOwnerId)!;
        return {
          status: 'matched',
          owner,
          rule: matchedRule,
          reason: chosenOption ? chosenOption.reason : matchedRule.reasonTemplate,
          requiredFields: matchedRule.requiredFields,
          priority: matchedRule.priority,
        };
      }

      return {
        status: 'ambiguous',
        rule: matchedRule,
        reason: matchedRule.reasonTemplate,
        requiredFields: matchedRule.requiredFields,
        priority: matchedRule.priority,
        clarifyingQuestion: matchedRule.clarifyingPrompt,
        clarifyingOptions: matchedRule.clarifyingOptions
          .filter((opt) => ownersById.has(opt.ownerId))
          .map((opt) => ({
            label: opt.label,
            owner: ownersById.get(opt.ownerId)!,
            reason: opt.reason,
          })),
      };
    }

    if (matchedRule && ownersById.has(matchedRule.ownerId)) {
      return {
        status: 'matched',
        owner: ownersById.get(matchedRule.ownerId)!,
        rule: matchedRule,
        reason: matchedRule.reasonTemplate,
        requiredFields: matchedRule.requiredFields,
        priority: matchedRule.priority,
      };
    }

    // 4. Match by product + issueType if processStep differs slightly
    const partialRule = activeRules.find(
      (r) => !r.isFallback && r.product === input.product && r.issueType === input.issueType,
    );
    if (partialRule && ownersById.has(partialRule.ownerId)) {
      return {
        status: 'matched',
        owner: ownersById.get(partialRule.ownerId)!,
        rule: partialRule,
        reason: `${partialRule.reasonTemplate} (Khớp theo sản phẩm ${input.product} và loại vấn đề ${input.issueType}).`,
        requiredFields: partialRule.requiredFields,
        priority: partialRule.priority,
      };
    }

    // 5. Controlled PO-approved fallback within the 8 approved owners (never a 9th or "Other" queue)
    const fallbackRule = activeRules.find((r) => r.isFallback) || activeRules[0];
    const fallbackOwner = ownersById.get(fallbackRule.ownerId) || this.state.routingOwners[4];

    return {
      status: 'fallback',
      owner: fallbackOwner,
      rule: fallbackRule,
      reason: `Chưa có quy tắc chi tiết cho tổ hợp "${input.product} · ${input.processStep} · ${input.issueType}". Áp dụng quy tắc điều phối dự phòng đã phê duyệt tới ${fallbackOwner.ownerName} (${fallbackOwner.ownerId}).`,
      requiredFields: fallbackRule.requiredFields,
      priority: fallbackRule.priority,
    };
  }

  public canUserAccessRequest(user: UserAccount, req: SupportRequest): boolean {
    if (user.role === 'ADMIN' || user.role === 'BDM' || user.role === 'MANAGEMENT' || user.role === 'PTKD') {
      return true;
    }
    if (user.role === 'SUPPORT_OWNER') {
      // Support owners can view requests assigned to their owner queue (or all HO queues if unassigned ownerId)
      return !user.assignedOwnerId || req.ownerId === user.assignedOwnerId;
    }
    if (user.role === 'CBQL') {
      return req.businessUnit === user.businessUnit;
    }
    // CBBH / FAQ_OWNER / APPROVER default to self-created requests
    return req.createdBy === user.userId;
  }

  public nextHistorySeq(draft: StoreState): string {
    draft.historySeq += 1;
    return `HIS-${String(draft.historySeq).padStart(4, '0')}`;
  }

  public nextNotificationSeq(draft: StoreState): string {
    draft.notificationSeq += 1;
    return `NTF-${String(draft.notificationSeq).padStart(4, '0')}`;
  }

  public nextAuditSeq(draft: StoreState): string {
    draft.auditSeq += 1;
    return `AUD-${String(draft.auditSeq).padStart(4, '0')}`;
  }

  public pushAudit(
    draft: StoreState,
    actor: UserAccount,
    action: string,
    entityType: string,
    entityId: string,
    summary: string,
    beforeObj?: unknown,
    afterObj?: unknown,
  ): void {
    draft.auditLogs.unshift({
      auditId: this.nextAuditSeq(draft),
      actorId: actor.userId,
      actorName: actor.displayName,
      actorRole: actor.role,
      action,
      entityType,
      entityId,
      summary,
      beforeJson: beforeObj ? JSON.stringify(beforeObj) : undefined,
      afterJson: afterObj ? JSON.stringify(afterObj) : undefined,
      createdAt: new Date().toISOString(),
    });
  }

  public pushNotification(
    draft: StoreState,
    params: {
      eventType: StoreState['notifications'][number]['eventType'];
      category: StoreState['notifications'][number]['category'];
      title: string;
      summary: string;
      recordId: string;
      targetView: string;
      recipientId: string;
      dedupKey: string;
    },
  ): void {
    if (draft.notifications.some((n) => n.dedupKey === params.dedupKey)) {
      return;
    }
    const nowIso = new Date().toISOString();
    draft.notifications.unshift({
      notificationId: this.nextNotificationSeq(draft),
      eventType: params.eventType,
      category: params.category,
      title: params.title,
      summary: params.summary,
      recordId: params.recordId,
      targetView: params.targetView,
      recipientId: params.recipientId,
      channel: 'IN_APP',
      deliveryStatus: 'SENT',
      isRead: false,
      dedupKey: params.dedupKey,
      createdAt: nowIso,
      sentAt: nowIso,
    });
  }

  public appendRequestHistory(
    draft: StoreState,
    params: Omit<RequestHistoryRecord, 'historyId' | 'actionTimestamp'>,
  ): RequestHistoryRecord {
    const rec: RequestHistoryRecord = {
      ...params,
      historyId: this.nextHistorySeq(draft),
      actionTimestamp: new Date().toISOString(),
    };
    draft.requestHistory.push(rec);
    return rec;
  }
}

export const repo = new OneSupportRepository();

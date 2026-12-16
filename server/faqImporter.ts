import fs from 'fs';
import path from 'path';
import type {
  ConfirmStatus,
  FaqContentType,
  FaqRecord,
  ProductCode,
  PublishStatus,
} from '../shared/types.ts';

function toIsoDate(ddmmyyyy: string): string {
  const clean = ddmmyyyy.trim();
  if (!clean || clean === '—' || clean === '-') return '';
  const m = clean.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (m) {
    return `${m[3]}-${m[2]}-${m[1]}`;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) return clean;
  return '';
}

function mapConfirmStatus(raw: string): ConfirmStatus {
  const s = raw.trim().toLowerCase();
  if (s === 'đã xác nhận') return 'Confirmed';
  if (s === 'xác nhận một phần') return 'Partially Confirmed';
  if (s === 'chờ xác nhận') return 'Pending';
  if (s.includes('mâu thuẫn') || s.includes('xác nhận lại')) return 'Conflicting';
  if (s.includes('chưa có câu trả lời')) return 'No Answer';
  if (s.includes('hết hiệu lực')) return 'Expired';
  return 'Pending';
}

function mapPublishStatus(confirmStatus: ConfirmStatus, opStatus: string): PublishStatus {
  if (confirmStatus === 'Expired') return 'Retired';
  if (opStatus.toLowerCase().includes('đề xuất')) return 'In Review';
  return 'Published';
}

function inferProduct(nhom: string, chuDe: string, question: string, keywords: string): ProductCode {
  const text = `${nhom} ${chuDe} ${question} ${keywords}`.toLowerCase();
  if (nhom === 'IT' || nhom === 'Cập nhật hệ thống') return 'JarvisX/IT';
  if (
    text.includes('thẻ') ||
    text.includes('ccadmin') ||
    text.includes('trích nợ') ||
    text.includes('loại thẻ') ||
    text.includes('card')
  ) {
    return 'CC';
  }
  if (
    text.includes('upl') ||
    text.includes('giải ngân') ||
    text.includes('lập lịch trả nợ') ||
    text.includes('khoản vay') ||
    text.includes('upper hhb')
  ) {
    return 'UPL';
  }
  if (text.includes('thấu chi') || text.includes('neo od')) return 'OD';
  if (
    text.includes('jarvis') ||
    text.includes('kyc') ||
    text.includes('nfc') ||
    text.includes('ocr') ||
    text.includes('il los') ||
    text.includes('activity') ||
    text.includes('wa_') ||
    text.includes('fa_')
  ) {
    return 'JarvisX/IT';
  }
  return 'Chung ĐVKD';
}

function inferContentType(nhom: string): FaqContentType {
  if (nhom === 'Sản phẩm / Chính sách') return 'Policy';
  if (nhom === 'IT' || nhom === 'Cập nhật hệ thống') return 'System/IT';
  return 'Process';
}

function inferDefaultOwner(nhom: string, chuDe: string, donVi: string, question: string): string {
  const text = `${nhom} ${chuDe} ${donVi} ${question}`.toLowerCase();
  if (text.includes('phân quyền') || text.includes('user') || text.includes('mfa') || text.includes('unlock') || text.includes('active tài khoản')) {
    return 'OWN-06';
  }
  if (text.includes('ngoại lệ') || text.includes('overriding') || text.includes('super vip') || text.includes('vvip')) {
    return 'OWN-08';
  }
  if (text.includes('thẻ') || text.includes('trích nợ') || text.includes('loại thẻ')) {
    return 'OWN-01';
  }
  if (text.includes('chứng từ') || text.includes('bàn giao') || text.includes('pdm') || text.includes('docau') || text.includes('văn bản xác nhận')) {
    return 'OWN-07';
  }
  if (text.includes('giải ngân') || text.includes('upl') || text.includes('lập lịch') || text.includes('cpc') || text.includes('thẩm định')) {
    if (text.includes('it ') || text.includes('lms') || text.includes('ado') || text.includes('jarvis') || text.includes('wa_') || text.includes('fa_')) {
      return 'OWN-04';
    }
    return 'OWN-02';
  }
  if (nhom === 'IT' || nhom === 'Cập nhật hệ thống' || text.includes('it') || text.includes('nfc') || text.includes('ocr') || text.includes('liveness') || text.includes('kyc')) {
    return 'OWN-04';
  }
  return 'OWN-05';
}

function extractErrorCodes(question: string, answer: string, keywords: string[]): string[] {
  const combined = `${question} ${answer} ${keywords.join(' ')}`;
  const matches = new Set<string>();
  const codePatterns = [
    /\b(?:BIO_CARD_\d+|DA\d+_\d+|WA_[A-Z0-9_]+|FA_[A-Z0-9_]+|WAIT_[A-Z0-9_]+|ERR-[A-Z0-9-]+|JX-\d+|INVALID SWIFT CHAR)\b/g,
  ];
  for (const pat of codePatterns) {
    const found = combined.match(pat) || [];
    for (const f of found) matches.add(f);
  }
  if (/\blỗi\s*'?5000'?/i.test(question)) matches.add('5000');
  return Array.from(matches);
}

export function loadJarvisXFaqsFromMarkdown(): FaqRecord[] {
  const mdPath = path.resolve(
    process.cwd(),
    'public',
    'assets',
    'aistudio',
    'onesupport_faq_database_jarvisx_full_26293cfd.md',
  );
  if (!fs.existsSync(mdPath)) {
    return [];
  }

  const raw = fs.readFileSync(mdPath, 'utf-8');
  const part2Idx = raw.indexOf('## Phần 2:');
  const part3Idx = raw.indexOf('## Phần 3:');
  if (part2Idx === -1) return [];
  const section2 = raw.slice(part2Idx, part3Idx !== -1 ? part3Idx : undefined);

  // Split by FAQ entries: ##### FAQ-0001 — ...
  const blocks = section2.split(/\n##### (FAQ-\d{4}) — /).slice(1);
  const results: FaqRecord[] = [];
  const nowIso = '2026-12-16T09:00:00.000Z';

  for (let i = 0; i < blocks.length; i += 2) {
    const faqId = blocks[i]?.trim();
    const body = blocks[i + 1] || '';
    if (!faqId) continue;

    const firstLineEnd = body.indexOf('\n');
    const shortQuestion = (firstLineEnd !== -1 ? body.slice(0, firstLineEnd) : body).trim();
    const rest = firstLineEnd !== -1 ? body.slice(firstLineEnd + 1) : '';

    // Optional full question section
    let fullQuestion = shortQuestion;
    const fullQMatch = rest.match(/\*\*Nội dung đầy đủ câu hỏi:\*\*\s*\n([\s\S]*?)\n\*\*Câu trả lời chuẩn:\*\*/);
    if (fullQMatch && fullQMatch[1].trim()) {
      fullQuestion = fullQMatch[1].trim().replace(/\n+/g, ' ');
    }

    // Answer section
    const ansMatch = rest.match(/\*\*Câu trả lời chuẩn:\*\*\s*\n([\s\S]*?)\n\*\*Thông tin chi tiết & quản trị:\*\*/);
    const answer = ansMatch ? ansMatch[1].trim() : '';

    // Table fields
    const meta: Record<string, string> = {};
    const tableSection = rest.split('**Thông tin chi tiết & quản trị:**')[1] || '';
    for (const line of tableSection.split('\n')) {
      const rowMatch = line.match(/^\|\s*`([^`]+)`\s*\|\s*(.*?)\s*\|$/);
      if (rowMatch) {
        meta[rowMatch[1].trim()] = rowMatch[2].trim().replace(/\\\|/g, '|');
      }
    }

    const nhomFaq = meta['NHOM_FAQ'] || 'Quy trình phối hợp';
    const chuDe = meta['CHU_DE'] || 'Chung';
    const confirmStatus = mapConfirmStatus(meta['TRANG_THAI_XAC_NHAN'] || '');
    const operationalStatus = meta['TRANG_THAI_VAN_HANH'] || 'Đang áp dụng';
    const publishStatus = mapPublishStatus(confirmStatus, operationalStatus);
    const versionLabel = meta['PHIEN_BAN'] && meta['PHIEN_BAN'] !== '—' ? meta['PHIEN_BAN'] : '1';
    const versionCurrent = Math.max(1, Math.round(parseFloat(versionLabel) || 1));

    const validFrom = toIsoDate(meta['NGAY_HIEU_LUC_TU'] || '');
    const validTo = toIsoDate(meta['NGAY_HIEU_LUC_DEN'] || '');
    const approvedDate = toIsoDate(meta['NGAY_XAC_NHAN'] || '');
    const approver = meta['NGUOI_XAC_NHAN'] && meta['NGUOI_XAC_NHAN'] !== '—' ? meta['NGUOI_XAC_NHAN'] : '';
    const ownerUnit = meta['DON_VI_CHU_QUAN'] && meta['DON_VI_CHU_QUAN'] !== '—' ? meta['DON_VI_CHU_QUAN'] : 'Cần xác nhận';
    const contactChannel = meta['DAU_MOI_PHU_TRACH'] && meta['DAU_MOI_PHU_TRACH'] !== '—' ? meta['DAU_MOI_PHU_TRACH'] : '';
    const applicableScope = meta['PHAM_VI_AP_DUNG'] && meta['PHAM_VI_AP_DUNG'] !== '—' ? meta['PHAM_VI_AP_DUNG'] : '';
    const source = meta['NGUON_THAM_CHIEU'] && meta['NGUON_THAM_CHIEU'] !== '—' ? meta['NGUON_THAM_CHIEU'] : 'Cơ sở dữ liệu JarvisX';
    const notes = meta['GHI_CHU'] && meta['GHI_CHU'] !== '—' ? meta['GHI_CHU'] : '';

    const rawKeywords = meta['TU_KHOA'] && meta['TU_KHOA'] !== '—' ? meta['TU_KHOA'] : '';
    const keywords = rawKeywords
      .split(';')
      .map((k) => k.trim())
      .filter(Boolean);

    const product = inferProduct(nhomFaq, chuDe, fullQuestion, rawKeywords);
    const contentType = inferContentType(nhomFaq);
    const errorCodes = extractErrorCodes(fullQuestion, answer, keywords);
    const defaultOwnerId = inferDefaultOwner(nhomFaq, chuDe, ownerUnit, fullQuestion);

    const record: FaqRecord = {
      faqId,
      product,
      category: nhomFaq,
      subCategory: chuDe,
      processStep: chuDe,
      contentType,
      question: fullQuestion,
      keywords,
      synonyms: [],
      errorCodes,
      answer,
      conflictNote: confirmStatus === 'Conflicting' ? notes : undefined,
      ownerUnit,
      confirmStatus,
      publishStatus,
      approver: approver || (confirmStatus === 'Confirmed' ? ownerUnit : 'Chưa xác nhận'),
      approvedDate,
      source,
      versionCurrent,
      versionLabel,
      operationalStatus,
      applicableScope,
      contactChannel,
      notes,
      validFrom,
      validTo,
      lastReviewedAt: approvedDate || '2026-12-16',
      nextReviewAt: '',
      attachmentTitles: [],
      relatedFaqIds: [],
      defaultOwnerId,
      approvalChain:
        confirmStatus === 'Confirmed'
          ? [{ stepOrder: 1, requiredRole: 'PTKD', status: 'Approved', actedBy: approver || ownerUnit, actedAt: approvedDate || '2026-12-16' }]
          : [{ stepOrder: 1, requiredRole: 'PTKD', status: 'Pending' }],
      createdAt: approvedDate ? `${approvedDate}T08:00:00.000Z` : nowIso,
      updatedAt: approvedDate ? `${approvedDate}T08:00:00.000Z` : nowIso,
    };

    results.push(record);
  }

  return results;
}

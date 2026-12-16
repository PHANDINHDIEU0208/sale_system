import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Compass,
  FileText,
  HelpCircle,
  History,
  Paperclip,
  PhoneCall,
  ShieldAlert,
  ThumbsDown,
  ThumbsUp,
  XCircle,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import { FaqConfirmBadge, PublishStatusBadge, formatDate } from './StatusBadge';
import type { FaqRecord, FaqVersionRecord, RoutingOwner, UserAccount } from '../../shared/types';

interface FaqDetailPayload {
  faq: FaqRecord;
  isEffectiveNow: boolean;
  versions: FaqVersionRecord[];
  relatedFaqs: FaqRecord[];
  defaultOwner: RoutingOwner | null;
  feedbackSummary: { helpfulCount: number; unresolvedCount: number; total: number };
}

function renderSourceSegments(sourceText: string) {
  const entries = sourceText
    .split(/\s*;\s*/)
    .map((s) => s.trim())
    .filter(Boolean);

  const linkify = (text: string) => {
    const parts = text.split(/(https?:\/\/[^\s|;]+)/g);
    return parts.map((part, idx) => {
      if (/^https?:\/\//.test(part)) {
        return (
          <a
            key={`${part}-${idx}`}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all font-mono text-[11px] font-medium text-emerald-800 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-950"
          >
            {part}
          </a>
        );
      }
      return (
        <span key={idx} className="break-words [overflow-wrap:anywhere]">
          {part}
        </span>
      );
    });
  };

  if (entries.length <= 1) {
    return (
      <p className="min-w-0 break-words [overflow-wrap:anywhere] text-[11.5px] leading-relaxed font-medium text-slate-800 sm:text-xs">
        {linkify(sourceText)}
      </p>
    );
  }

  return (
    <ul className="space-y-1.5">
      {entries.map((entry, idx) => (
        <li
          key={idx}
          className="min-w-0 break-words [overflow-wrap:anywhere] border-b border-slate-200/70 pb-1.5 text-[11.5px] leading-relaxed font-medium text-slate-800 last:border-0 last:pb-0 sm:text-xs"
        >
          {linkify(entry)}
        </li>
      ))}
    </ul>
  );
}

interface FaqDetailViewProps {
  faqId: string;
  currentUser: UserAccount | null;
  onBack: () => void;
  onOpenFaq: (faqId: string) => void;
  onStillNeedHelp: (faq: FaqRecord) => void;
  onGoContacts?: () => void;
  onRequireLogin: () => void;
}

export function FaqDetailView({
  faqId,
  currentUser,
  onBack,
  onOpenFaq,
  onStillNeedHelp,
  onGoContacts,
  onRequireLogin,
}: FaqDetailViewProps) {
  const [data, setData] = useState<FaqDetailPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedbackSent, setFeedbackSent] = useState<string>('');
  const [showVersions, setShowVersions] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError('');
    setFeedbackSent('');
    apiFetch<FaqDetailPayload>(`/api/faqs/${faqId}`)
      .then((d) => setData(d))
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được hướng dẫn.'))
      .finally(() => setLoading(false));
  }, [faqId]);

  async function sendFeedback(outcome: 'helpful' | 'not_helpful' | 'unresolved') {
    if (!currentUser) {
      onRequireLogin();
      return;
    }
    try {
      await apiFetch(`/api/faqs/${faqId}/feedback`, {
        method: 'POST',
        body: JSON.stringify({ outcome }),
      });
      setFeedbackSent(
        outcome === 'helpful'
          ? 'Cảm ơn bạn đã xác nhận hướng dẫn hữu ích. Đã ghi nhận vào chỉ số tự phục vụ.'
          : 'Đã ghi nhận phản hồi để PTKD rà soát cải thiện nội dung.',
      );
      const refreshed = await apiFetch<FaqDetailPayload>(`/api/faqs/${faqId}`);
      setData(refreshed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể gửi phản hồi.');
    }
  }

  if (loading) {
    return <div className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />;
  }
  if (error || !data) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        {error || 'Không tìm thấy FAQ.'}
      </div>
    );
  }

  const { faq, isEffectiveNow, versions, relatedFaqs, defaultOwner, feedbackSummary } = data;

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại kết quả
      </button>

      {/* Critical Trust Banners per FR-02 */}
      {faq.confirmStatus === 'Expired' && (
        <div className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
          <div>
            <p className="font-semibold">Nội dung này đã hết hiệu lực và không được dùng làm hướng dẫn hiện hành.</p>
            <p className="mt-1 text-xs text-red-800">
              Bản ghi được lưu lại phục vụ kiểm toán lịch sử. Vui lòng tạo yêu cầu hỗ trợ hoặc tìm văn bản thay thế mới nhất.
            </p>
          </div>
        </div>
      )}

      {faq.confirmStatus === 'Pending' && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <p className="font-semibold">Thông tin đang chờ xác nhận. Vui lòng không sử dụng như chính sách chính thức.</p>
            <p className="mt-1 text-xs text-amber-900">
              Nếu bạn đang xử lý hồ sơ thực tế, hãy nhấn “Vẫn cần hỗ trợ” để gửi yêu cầu xác nhận chính thức tới đầu mối phụ trách.
            </p>
          </div>
        </div>
      )}

      {faq.confirmStatus === 'Conflicting' && (
        <div className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-950">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
          <div>
            <p className="font-semibold">Cảnh báo xung đột nội dung — Không tự ý chọn một phương án để áp dụng.</p>
            {faq.conflictNote && <p className="mt-1 text-xs text-red-900">{faq.conflictNote}</p>}
          </div>
        </div>
      )}

      {faq.confirmStatus === 'Partially Confirmed' && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div className="space-y-1 text-xs">
            <p className="text-sm font-semibold">Hướng dẫn mới được xác nhận một phần</p>
            {faq.confirmedPortion && (
              <p>
                <strong>Phần đã xác nhận:</strong> {faq.confirmedPortion}
              </p>
            )}
            {faq.unresolvedPortion && (
              <p>
                <strong>Phần chưa chốt chính thức:</strong> {faq.unresolvedPortion}
              </p>
            )}
          </div>
        </div>
      )}

      {faq.confirmStatus === 'No Answer' && (
        <div className="flex items-start gap-3 rounded-xl border border-slate-300 bg-slate-100 p-4 text-sm text-slate-900">
          <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-slate-600" />
          <div>
            <p className="font-semibold">Câu hỏi chưa có câu trả lời xác nhận chính thức.</p>
            <p className="mt-1 text-xs text-slate-700">
              Không tự suy đoán quy trình hoặc chính sách khi xử lý hồ sơ thực tế. Vui lòng nhấn “Vẫn cần hỗ trợ” để chuyển yêu cầu tới đầu mối chuyên trách giải đáp.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Answer Content */}
        <div className="min-w-0 space-y-6 lg:col-span-2">
          <article className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-800">{faq.faqId}</span>
                <span aria-hidden="true">·</span>
                <span>{faq.product}</span>
                <span aria-hidden="true">·</span>
                <span>{faq.category}</span>
                <span aria-hidden="true">·</span>
                <span className="break-words">{faq.processStep}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <FaqConfirmBadge status={faq.confirmStatus} isEffectiveNow={isEffectiveNow} />
                <PublishStatusBadge status={faq.publishStatus} />
              </div>
            </div>

            <h1 className="mt-4 break-words [overflow-wrap:anywhere] font-display text-lg font-bold text-slate-900 text-balance sm:text-xl md:text-2xl">
              {faq.question}
            </h1>

            {faq.errorCodes.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-medium">Mã lỗi liên quan:</span>
                {faq.errorCodes.map((code) => (
                  <span key={code} className="break-all font-mono font-medium text-slate-900">
                    {code}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6 min-w-0 whitespace-pre-line break-words [overflow-wrap:anywhere] border-t border-slate-100 pt-5 text-sm leading-relaxed text-slate-800">
              {faq.answer}
            </div>

            {faq.attachmentTitles.length > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-4">
                <h2 className="text-xs font-semibold text-slate-700">Tài liệu tham chiếu đính kèm</h2>
                <ul className="mt-2 space-y-1.5">
                  {faq.attachmentTitles.map((att) => (
                    <li key={att} className="flex min-w-0 items-start gap-2 text-xs text-emerald-800">
                      <Paperclip className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span className="min-w-0 break-words [overflow-wrap:anywhere]">{att}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Feedback & Escalation Actions */}
            <div className="mt-6 flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => sendFeedback('helpful')}
                  disabled={faq.confirmStatus === 'Expired'}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-900 hover:bg-emerald-100 disabled:opacity-50"
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  Thông tin này hữu ích ({feedbackSummary.helpfulCount})
                </button>
                <button
                  type="button"
                  onClick={() => sendFeedback('unresolved')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <ThumbsDown className="h-3.5 w-3.5" />
                  Chưa giải quyết được ({feedbackSummary.unresolvedCount})
                </button>
              </div>

              <button
                type="button"
                onClick={() => onStillNeedHelp(faq)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
              >
                <Compass className="h-4 w-4" />
                Vẫn cần hỗ trợ
              </button>
            </div>

            {feedbackSent && (
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                <span>{feedbackSent}</span>
              </div>
            )}
          </article>

          {/* Version History */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <button
              type="button"
              onClick={() => setShowVersions((s) => !s)}
              className="flex w-full items-center justify-between text-left"
            >
              <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-slate-900">
                <History className="h-4 w-4 text-slate-500" />
                Lịch sử phiên bản ({versions.length || 1} phiên bản)
              </span>
              <span className="text-xs font-medium text-emerald-800">
                {showVersions ? 'Ẩn lịch sử' : 'Xem lịch sử'}
              </span>
            </button>

            {showVersions && (
              <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                {versions.length === 0 ? (
                  <p className="text-xs text-slate-500">Phiên bản hiện tại: v{faq.versionCurrent} (chưa có bản thay thế trước đó).</p>
                ) : (
                  versions.map((v) => (
                    <div key={v.versionId} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-slate-900">
                          v{v.versionNumber} · {v.versionId}
                        </span>
                        <PublishStatusBadge status={v.publishStatus} />
                      </div>
                      <p className="mt-1 text-slate-700">
                        <strong>Lý do thay đổi:</strong> {v.changeReason}
                      </p>
                      <p className="mt-0.5 text-slate-500 tabular-nums">
                        Người cập nhật: {v.changedBy} · Hiệu lực {formatDate(v.validFrom)} – {formatDate(v.validTo)}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Trust Metadata Sidebar */}
        <aside className="min-w-0 space-y-4">
          <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <h2 className="inline-flex items-center gap-2 font-display text-sm font-semibold text-slate-900">
              <FileText className="h-4 w-4 shrink-0 text-emerald-700" />
              <span>Thông tin xác thực & Nguồn</span>
            </h2>
            <dl className="mt-4 space-y-2.5 text-[11.5px] sm:text-xs">
              <div className="flex flex-col gap-0.5 border-b border-slate-100 pb-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-slate-500">Đơn vị sở hữu</dt>
                <dd className="min-w-0 break-words [overflow-wrap:anywhere] font-medium text-slate-900 sm:text-right">
                  {faq.ownerUnit}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 border-b border-slate-100 pb-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-slate-500">Người/Vai trò duyệt</dt>
                <dd className="min-w-0 break-words [overflow-wrap:anywhere] font-medium text-slate-900 sm:text-right">
                  {faq.approver || 'Đang chờ'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="shrink-0 text-slate-500">Ngày xác nhận</dt>
                <dd className="text-right font-mono tabular-nums text-slate-900">{formatDate(faq.approvedDate)}</dd>
              </div>

              {/* Nguồn văn bản: stacked wrap-safe box so long citations/URLs never overflow on web or mobile */}
              <div className="flex flex-col gap-1.5 border-b border-slate-100 pb-2.5">
                <dt className="text-[11px] font-medium text-slate-500">Nguồn văn bản</dt>
                <dd className="min-w-0 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-2">
                  {renderSourceSegments(faq.source)}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="shrink-0 text-slate-500">Phiên bản</dt>
                <dd className="text-right font-mono tabular-nums text-slate-900">
                  v{faq.versionLabel || faq.versionCurrent}
                </dd>
              </div>
              {faq.operationalStatus && (
                <div className="flex flex-col gap-0.5 border-b border-slate-100 pb-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <dt className="shrink-0 text-slate-500">Trạng thái vận hành</dt>
                  <dd className="min-w-0 break-words [overflow-wrap:anywhere] font-medium text-slate-900 sm:text-right">
                    {faq.operationalStatus}
                  </dd>
                </div>
              )}
              {faq.applicableScope && (
                <div className="flex flex-col gap-0.5 border-b border-slate-100 pb-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <dt className="shrink-0 text-slate-500">Phạm vi áp dụng</dt>
                  <dd className="min-w-0 break-words [overflow-wrap:anywhere] font-medium text-slate-900 sm:text-right">
                    {faq.applicableScope}
                  </dd>
                </div>
              )}
              <div className="flex flex-col gap-0.5 border-b border-slate-100 pb-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-slate-500">Hiệu lực từ – đến</dt>
                <dd className="font-mono tabular-nums text-slate-900 sm:text-right">
                  {formatDate(faq.validFrom)} – {formatDate(faq.validTo)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="shrink-0 text-slate-500">Rà soát gần nhất</dt>
                <dd className="text-right font-mono tabular-nums text-slate-900">{formatDate(faq.lastReviewedAt)}</dd>
              </div>
              {faq.contactChannel && (
                <div className="flex flex-col gap-0.5 border-b border-slate-100 pb-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <dt className="shrink-0 text-slate-500">Đầu mối phụ trách</dt>
                  <dd className="min-w-0 break-words [overflow-wrap:anywhere] font-medium text-slate-900 sm:text-right">
                    {faq.contactChannel}
                  </dd>
                </div>
              )}
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-slate-500">Đầu mối chuyển tiếp</dt>
                <dd className="min-w-0 break-words [overflow-wrap:anywhere] font-medium text-emerald-800 sm:text-right">
                  {defaultOwner ? `${defaultOwner.ownerId} · ${defaultOwner.ownerName}` : faq.defaultOwnerId}
                </dd>
              </div>
            </dl>
            {faq.notes && (
              <div className="mt-4 break-words [overflow-wrap:anywhere] rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11.5px] leading-relaxed text-slate-700 sm:text-xs">
                <span className="font-semibold text-slate-900">Ghi chú quản trị: </span>
                {faq.notes}
              </div>
            )}
            {onGoContacts && (
              <div className="mt-4 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={onGoContacts}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                >
                  <PhoneCall className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                  <span>Xem danh bạ đầu mối & email liên hệ</span>
                </button>
              </div>
            )}
          </div>

          {relatedFaqs.length > 0 && (
            <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <h2 className="font-display text-sm font-semibold text-slate-900">Hướng dẫn liên quan</h2>
              <ul className="mt-3 space-y-2.5">
                {relatedFaqs.map((rel) => (
                  <li key={rel.faqId} className="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onOpenFaq(rel.faqId)}
                      className="break-words [overflow-wrap:anywhere] text-left text-xs font-medium text-slate-800 hover:text-emerald-800 hover:underline"
                    >
                      <span className="font-mono text-slate-500">{rel.faqId}</span> · {rel.question}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

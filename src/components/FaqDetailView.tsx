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

interface FaqDetailViewProps {
  faqId: string;
  currentUser: UserAccount | null;
  onBack: () => void;
  onOpenFaq: (faqId: string) => void;
  onStillNeedHelp: (faq: FaqRecord) => void;
  onRequireLogin: () => void;
}

export function FaqDetailView({
  faqId,
  currentUser,
  onBack,
  onOpenFaq,
  onStillNeedHelp,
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
        <div className="space-y-6 lg:col-span-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-800">{faq.faqId}</span>
                <span aria-hidden="true">·</span>
                <span>{faq.product}</span>
                <span aria-hidden="true">·</span>
                <span>{faq.category}</span>
                <span aria-hidden="true">·</span>
                <span>{faq.processStep}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaqConfirmBadge status={faq.confirmStatus} isEffectiveNow={isEffectiveNow} />
                <PublishStatusBadge status={faq.publishStatus} />
              </div>
            </div>

            <h1 className="mt-4 font-display text-xl font-bold text-slate-900 text-balance md:text-2xl">
              {faq.question}
            </h1>

            {faq.errorCodes.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-medium">Mã lỗi liên quan:</span>
                {faq.errorCodes.map((code) => (
                  <span key={code} className="font-mono font-medium text-slate-900">
                    {code}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6 whitespace-pre-line border-t border-slate-100 pt-5 text-sm leading-relaxed text-slate-800">
              {faq.answer}
            </div>

            {faq.attachmentTitles.length > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-4">
                <h2 className="text-xs font-semibold text-slate-700">Tài liệu tham chiếu đính kèm</h2>
                <ul className="mt-2 space-y-1.5">
                  {faq.attachmentTitles.map((att) => (
                    <li key={att} className="inline-flex items-center gap-2 text-xs text-emerald-800">
                      <Paperclip className="h-3.5 w-3.5" />
                      <span>{att}</span>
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
        <aside className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="inline-flex items-center gap-2 font-display text-sm font-semibold text-slate-900">
              <FileText className="h-4 w-4 text-emerald-700" />
              Thông tin xác thực & Nguồn
            </h2>
            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Đơn vị sở hữu</dt>
                <dd className="text-right font-medium text-slate-900">{faq.ownerUnit}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Người/Vai trò duyệt</dt>
                <dd className="text-right font-medium text-slate-900">{faq.approver || 'Đang chờ'}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Ngày xác nhận</dt>
                <dd className="text-right font-mono tabular-nums text-slate-900">{formatDate(faq.approvedDate)}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Nguồn văn bản</dt>
                <dd className="text-right font-medium text-slate-900">{faq.source}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Phiên bản</dt>
                <dd className="text-right font-mono tabular-nums text-slate-900">
                  v{faq.versionLabel || faq.versionCurrent}
                </dd>
              </div>
              {faq.operationalStatus && (
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Trạng thái vận hành</dt>
                  <dd className="text-right font-medium text-slate-900">{faq.operationalStatus}</dd>
                </div>
              )}
              {faq.applicableScope && (
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Phạm vi áp dụng</dt>
                  <dd className="text-right font-medium text-slate-900">{faq.applicableScope}</dd>
                </div>
              )}
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Hiệu lực từ – đến</dt>
                <dd className="text-right font-mono tabular-nums text-slate-900">
                  {formatDate(faq.validFrom)} – {formatDate(faq.validTo)}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Rà soát gần nhất</dt>
                <dd className="text-right font-mono tabular-nums text-slate-900">{formatDate(faq.lastReviewedAt)}</dd>
              </div>
              {faq.contactChannel && (
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">Đầu mối phụ trách</dt>
                  <dd className="text-right font-medium text-slate-900">{faq.contactChannel}</dd>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Đầu mối chuyển tiếp</dt>
                <dd className="text-right font-medium text-emerald-800">
                  {defaultOwner ? `${defaultOwner.ownerId} · ${defaultOwner.ownerName}` : faq.defaultOwnerId}
                </dd>
              </div>
            </dl>
            {faq.notes && (
              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">Ghi chú quản trị: </span>
                {faq.notes}
              </div>
            )}
          </div>

          {relatedFaqs.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-display text-sm font-semibold text-slate-900">Hướng dẫn liên quan</h2>
              <ul className="mt-3 space-y-2.5">
                {relatedFaqs.map((rel) => (
                  <li key={rel.faqId} className="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onOpenFaq(rel.faqId)}
                      className="text-left text-xs font-medium text-slate-800 hover:text-emerald-800 hover:underline"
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

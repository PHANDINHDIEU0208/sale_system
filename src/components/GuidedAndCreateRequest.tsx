import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  HelpCircle,
  Lock,
  Paperclip,
  PhoneCall,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import { PriorityBadge, formatDateTime } from './StatusBadge';
import type {
  IssueType,
  ProductCode,
  RequestPriority,
  RoutingEvaluationResult,
  RoutingOwner,
  SupportRequest,
  UserAccount,
} from '../../shared/types';

export interface RequestPrefill {
  product?: ProductCode;
  processStep?: string;
  issueType?: IssueType;
  errorCode?: string;
  title?: string;
  faqId?: string;
  incidentId?: string;
  ownerId?: string;
  ownerName?: string;
  requiredFields?: string[];
  priority?: RequestPriority;
}

const PROCESS_STEPS_BY_PRODUCT: Record<ProductCode, string[]> = {
  CC: ['Phát hành thẻ', 'Phí & Sao kê', 'Giao dịch', 'Hạn mức'],
  UPL: ['Hồ sơ vay', 'Phê duyệt', 'Giải ngân', 'Tất toán'],
  OD: ['Cấp hạn mức', 'Sử dụng hạn mức', 'Gia hạn / Thu lãi'],
  'JarvisX/IT': ['Đăng nhập & Quyền truy cập', 'Vận hành hệ thống', 'eKYC / Tích hợp'],
  'Chung ĐVKD': ['Điều phối chung', 'Chính sách bán hàng'],
};

const ISSUE_TYPES: IssueType[] = [
  'Hệ thống',
  'Quy trình',
  'Chính sách',
  'Phân quyền',
  'Chứng từ',
  'Giao dịch',
  'Ngoại lệ',
];

export function GuidedSupportView({
  prefill,
  onGoContacts,
  onProceedCreateRequest,
}: {
  prefill?: RequestPrefill;
  onGoContacts?: () => void;
  onProceedCreateRequest: (nextPrefill: RequestPrefill) => void;
}) {
  const [product, setProduct] = useState<ProductCode>(prefill?.product || 'CC');
  const [processStep, setProcessStep] = useState(
    prefill?.processStep || PROCESS_STEPS_BY_PRODUCT[prefill?.product || 'CC'][0],
  );
  const [issueType, setIssueType] = useState<IssueType>(prefill?.issueType || 'Hệ thống');
  const [errorCode, setErrorCode] = useState(prefill?.errorCode || '');
  const [clarifiedOwnerId, setClarifiedOwnerId] = useState<string>('');
  const [evaluation, setEvaluation] = useState<RoutingEvaluationResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const validSteps = PROCESS_STEPS_BY_PRODUCT[product] || [];
    if (!validSteps.includes(processStep)) {
      setProcessStep(validSteps[0] || 'Chung');
    }
    setClarifiedOwnerId('');
  }, [product]);

  async function evaluate(overrideOwnerId?: string) {
    setLoading(true);
    try {
      const res = await apiFetch<RoutingEvaluationResult>('/api/routing/evaluate', {
        method: 'POST',
        body: JSON.stringify({
          product,
          processStep,
          issueType,
          errorCode: errorCode.trim(),
          clarifiedOwnerId: overrideOwnerId ?? (clarifiedOwnerId || undefined),
        }),
      });
      setEvaluation(res);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    evaluate();
  }, [product, processStep, issueType]);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-start gap-3">
          <Compass className="mt-0.5 h-6 w-6 text-emerald-700 shrink-0" />
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900">
              Hỗ trợ theo tình huống & Định tuyến đầu mối
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Chọn đúng ngữ cảnh nghiệp vụ để hệ thống xác định chính xác 1 trong 8 đầu mối Hội sở được phê duyệt (không có hàng đợi “Khác”).
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">1. Sản phẩm / Hệ thống</label>
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value as ProductCode)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
            >
              <option value="CC">Thẻ tín dụng (CC)</option>
              <option value="UPL">Vay tín chấp (UPL)</option>
              <option value="OD">Thấu chi (OD)</option>
              <option value="JarvisX/IT">JarvisX / Hệ thống IT</option>
              <option value="Chung ĐVKD">Nghiệp vụ chung ĐVKD</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">2. Bước nghiệp vụ</label>
            <select
              value={processStep}
              onChange={(e) => {
                setProcessStep(e.target.value);
                setClarifiedOwnerId('');
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
            >
              {(PROCESS_STEPS_BY_PRODUCT[product] || []).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">3. Loại vấn đề</label>
            <select
              value={issueType}
              onChange={(e) => {
                setIssueType(e.target.value as IssueType);
                setClarifiedOwnerId('');
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
            >
              {ISSUE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              4. Mã lỗi / Mã trạng thái (nếu có)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={errorCode}
                onChange={(e) => setErrorCode(e.target.value)}
                placeholder="VD: ERR-CC-403, ERR-UPL-902, JX-504"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 font-mono text-sm text-slate-900"
              />
              <button
                type="button"
                onClick={() => evaluate()}
                className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                Kiểm tra
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Routing Evaluation Result */}
      {loading ? (
        <div className="h-40 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />
      ) : evaluation ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          {evaluation.status === 'ambiguous' && evaluation.clarifyingOptions ? (
            <div className="space-y-4">
              <div className="flex items-start gap-2.5 text-amber-900">
                <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <h2 className="font-display text-base font-semibold">
                    Cần làm rõ thêm để chọn đúng 1 đầu mối phụ trách
                  </h2>
                  <p className="mt-1 text-sm text-slate-700">{evaluation.clarifyingQuestion}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {evaluation.clarifyingOptions.map((opt) => (
                  <button
                    key={opt.owner.ownerId}
                    type="button"
                    onClick={() => {
                      setClarifiedOwnerId(opt.owner.ownerId);
                      evaluate(opt.owner.ownerId);
                    }}
                    className="rounded-lg border border-slate-300 bg-slate-50 p-4 text-left transition-colors hover:border-emerald-700 hover:bg-emerald-50/50"
                  >
                    <p className="text-sm font-semibold text-slate-900">{opt.label}</p>
                    <p className="mt-1 text-xs text-slate-600">
                      Đầu mối: {opt.owner.ownerId} · {opt.owner.ownerName}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : evaluation.owner ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>Đầu mối đề xuất</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-emerald-800">{evaluation.owner.ownerId}</span>
                    {evaluation.status === 'fallback' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-amber-800">Quy tắc dự phòng đã phê duyệt</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-slate-900">
                    {evaluation.owner.ownerName}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {evaluation.owner.ownerUnit} · Kênh tiếp nhận: {evaluation.owner.contactChannel}
                  </p>
                </div>
                <PriorityBadge priority={evaluation.priority} />
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <strong className="text-slate-900">Lý do định tuyến:</strong> {evaluation.reason}
              </div>

              {evaluation.requiredFields.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-slate-700">Thông tin / bằng chứng cần chuẩn bị:</h3>
                  <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {evaluation.requiredFields.map((field) => (
                      <li
                        key={field}
                        className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                        <span>{field}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                {onGoContacts ? (
                  <button
                    type="button"
                    onClick={onGoContacts}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                  >
                    <PhoneCall className="h-3.5 w-3.5 text-emerald-700" />
                    Tra cứu email / tổng đài đầu mối
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() =>
                    onProceedCreateRequest({
                      ...prefill,
                      product,
                      processStep,
                      issueType,
                      errorCode: errorCode.trim().toUpperCase(),
                      ownerId: evaluation.owner!.ownerId,
                      ownerName: evaluation.owner!.ownerName,
                      requiredFields: evaluation.requiredFields,
                      priority: evaluation.priority,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
                >
                  Tiếp tục tạo yêu cầu tới {evaluation.owner.ownerId}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function CreateRequestView({
  prefill,
  currentUser,
  onRequireLogin,
  onCreated,
}: {
  prefill: RequestPrefill;
  currentUser: UserAccount | null;
  onRequireLogin: () => void;
  onCreated: (requestId: string) => void;
}) {
  const [owners, setOwners] = useState<RoutingOwner[]>([]);
  const [product, setProduct] = useState<ProductCode>(prefill.product || 'CC');
  const [processStep, setProcessStep] = useState(prefill.processStep || 'Phát hành thẻ');
  const [issueType, setIssueType] = useState<IssueType>(prefill.issueType || 'Hệ thống');
  const [errorCode, setErrorCode] = useState(prefill.errorCode || '');
  const [ownerId, setOwnerId] = useState(prefill.ownerId || 'OWN-01');
  const [priority, setPriority] = useState<RequestPriority>(prefill.priority || 'Normal');
  const [title, setTitle] = useState(prefill.title || '');
  const [description, setDescription] = useState('');
  const [evidenceFields, setEvidenceFields] = useState<Record<string, string>>({});
  const [attachmentNames, setAttachmentNames] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdResult, setCreatedResult] = useState<{
    request: SupportRequest;
    owner: RoutingOwner;
    warnings: string[];
  } | null>(null);

  useEffect(() => {
    apiFetch<{ owners: RoutingOwner[] }>('/api/routing/meta')
      .then((d) => setOwners(d.owners))
      .catch(() => {});
  }, []);

  if (!currentUser) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <Lock className="mx-auto h-9 w-9 text-slate-400" />
        <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
          Vui lòng đăng nhập để gửi yêu cầu hỗ trợ
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Hệ thống cần xác định danh tính và ĐVKD của bạn để gắn quyền truy cập và tính SLA chính xác.
        </p>
        <button
          type="button"
          onClick={onRequireLogin}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
        >
          Đăng nhập / Đăng ký ĐVKD
        </button>
      </div>
    );
  }

  if (createdResult) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-white p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 text-emerald-700 shrink-0" />
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900">Yêu cầu đã được ghi nhận</h1>
            <p className="mt-1 text-sm text-slate-600">
              Mã yêu cầu <span className="font-mono font-semibold text-slate-900">{createdResult.request.requestId}</span> đã được chuyển tới{' '}
              <strong>
                {createdResult.owner.ownerId} · {createdResult.owner.ownerName}
              </strong>
              .
            </p>
          </div>
        </div>

        {createdResult.warnings.length > 0 && (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <p className="font-semibold">Hệ thống đã tự động che dữ liệu nhạy cảm:</p>
            <ul className="mt-1 list-disc pl-4">
              {createdResult.warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        )}

        <dl className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-3">
          <div>
            <dt className="text-slate-500">Đơn vị gửi</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{createdResult.request.businessUnit}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Mức ưu tiên & Chính sách SLA</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{createdResult.request.slaPolicyId}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Hạn SLA dự kiến</dt>
            <dd className="mt-0.5 font-mono tabular-nums text-slate-900">{formatDateTime(createdResult.request.slaDueAt)}</dd>
          </div>
        </dl>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => onCreated(createdResult.request.requestId)}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
          >
            Theo dõi yêu cầu vừa tạo
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await apiFetch<{
        request: SupportRequest;
        owner: RoutingOwner;
        warnings: string[];
      }>('/api/requests', {
        method: 'POST',
        body: JSON.stringify({
          product,
          processStep,
          issueType,
          errorCode,
          ownerId,
          priority,
          title,
          description,
          faqId: prefill.faqId,
          incidentId: prefill.incidentId,
          evidenceFields,
          attachmentNames,
        }),
      });
      setCreatedResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể gửi yêu cầu.');
    } finally {
      setSubmitting(false);
    }
  }

  const requiredEvidence = prefill.requiredFields || ['Mã hồ sơ tham chiếu (ẩn danh)', 'Thời điểm phát sinh'];

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="font-display text-xl font-bold text-slate-900">Tạo yêu cầu hỗ trợ gửi Hội sở</h1>
        <p className="mt-1 text-xs text-slate-500">
          Người gửi: {currentUser.displayName} · {currentUser.businessUnit} · {currentUser.channel}
          {prefill.faqId && ` · Liên kết FAQ: ${prefill.faqId}`}
          {prefill.incidentId && ` · Liên kết Sự cố: ${prefill.incidentId}`}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">Sản phẩm</label>
          <select
            value={product}
            onChange={(e) => setProduct(e.target.value as ProductCode)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            <option value="CC">CC</option>
            <option value="UPL">UPL</option>
            <option value="OD">OD</option>
            <option value="JarvisX/IT">JarvisX/IT</option>
            <option value="Chung ĐVKD">Chung ĐVKD</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">Bước nghiệp vụ</label>
          <input
            type="text"
            required
            value={processStep}
            onChange={(e) => setProcessStep(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">Đầu mối tiếp nhận (1 trong 8 đầu mối chuẩn)</label>
          <select
            value={ownerId}
            onChange={(e) => setOwnerId(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          >
            {owners.map((o) => (
              <option key={o.ownerId} value={o.ownerId}>
                {o.ownerId} — {o.ownerName}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Loại vấn đề</label>
            <select
              value={issueType}
              onChange={(e) => setIssueType(e.target.value as IssueType)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              {ISSUE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Mức ưu tiên</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as RequestPriority)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              <option value="Normal">Thông thường (8h)</option>
              <option value="High">Ưu tiên cao (4h)</option>
              <option value="Urgent">Khẩn cấp (2h)</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700">Tiêu đề tóm tắt vấn đề *</label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="VD: Khách hàng không nhận được OTP kích hoạt thẻ sau đổi SĐT"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700">Mã lỗi (nếu có)</label>
        <input
          type="text"
          value={errorCode}
          onChange={(e) => setErrorCode(e.target.value)}
          placeholder="VD: ERR-CC-403"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700">Mô tả chi tiết tình huống *</label>
        <textarea
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Mô tả các bước đã kiểm tra theo FAQ và hiện trạng đang gặp…"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
      </div>

      {/* Required Evidence Fields */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <h2 className="text-xs font-semibold text-slate-800">Thông tin bổ sung theo đầu mối</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {requiredEvidence.map((field) => (
            <div key={field}>
              <label className="mb-1 block text-xs text-slate-600">{field}</label>
              <input
                type="text"
                value={evidenceFields[field] || ''}
                onChange={(e) => setEvidenceFields((prev) => ({ ...prev, [field]: e.target.value }))}
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Privacy & Attachment Notice */}
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div className="flex-1">
            <p className="font-semibold">Lưu ý bảo mật dữ liệu khách hàng</p>
            <p className="mt-0.5 text-amber-900">
              Không nhập hoặc đính kèm số thẻ đầy đủ (16 số), số CCCD đầy đủ hoặc hồ sơ khách hàng chưa che thông tin định danh. Chỉ dùng 4 số cuối thẻ hoặc mã hồ sơ tham chiếu.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-amber-100/50">
                <Paperclip className="h-3.5 w-3.5" />
                Chọn tệp đính kèm (tối đa 5 tệp)
                <input
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []).map((f) => f.name);
                    setAttachmentNames((prev) => Array.from(new Set([...prev, ...files])).slice(0, 5));
                  }}
                />
              </label>
              {attachmentNames.map((name) => (
                <span key={name} className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu hỗ trợ'}
        </button>
      </div>
    </form>
  );
}

import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  FileSpreadsheet,
  GitBranch,
  History,
  Info,
  Lock,
  Plus,
  ShieldCheck,
  Upload,
  UserCog,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import {
  FaqConfirmBadge,
  PublishStatusBadge,
  formatDate,
  formatDateTime,
  roleLabel,
} from './StatusBadge';
import type {
  AuditLogRecord,
  FaqContentType,
  FaqRecord,
  FaqVersionRecord,
  IssueType,
  ProductCode,
  RequestPriority,
  Role,
  RoutingEvaluationResult,
  RoutingOwner,
  RoutingRule,
  SupportRequest,
  UserAccount,
} from '../../shared/types';

// ==========================================
// Screen 9: Knowledge Administration
// ==========================================
export function KnowledgeAdminView({
  currentUser,
  proposedFromRequest,
  onClearProposal,
  onRequireLogin,
  onOpenFaq,
}: {
  currentUser: UserAccount | null;
  proposedFromRequest: SupportRequest | null;
  onClearProposal: () => void;
  onRequireLogin: () => void;
  onOpenFaq: (faqId: string) => void;
}) {
  const [faqs, setFaqs] = useState<FaqRecord[]>([]);
  const [versions, setVersions] = useState<FaqVersionRecord[]>([]);
  const [owners, setOwners] = useState<RoutingOwner[]>([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  // Draft form
  const [showCreate, setShowCreate] = useState(Boolean(proposedFromRequest));
  const [question, setQuestion] = useState(proposedFromRequest ? proposedFromRequest.title : '');
  const [answer, setAnswer] = useState('');
  const [product, setProduct] = useState<ProductCode>(proposedFromRequest?.product || 'CC');
  const [processStep, setProcessStep] = useState(proposedFromRequest?.processStep || 'Phát hành thẻ');
  const [contentType, setContentType] = useState<FaqContentType>('Process');
  const [source, setSource] = useState(
    proposedFromRequest ? `Đề xuất từ yêu cầu ${proposedFromRequest.requestId}` : '',
  );
  const [errorCodes, setErrorCodes] = useState(proposedFromRequest?.errorCode || '');
  const [keywords, setKeywords] = useState('');
  const [defaultOwnerId, setDefaultOwnerId] = useState(proposedFromRequest?.ownerId || 'OWN-01');

  // Version viewer
  const [selectedFaqForVersions, setSelectedFaqForVersions] = useState<FaqRecord | null>(null);

  // Admin table search & filter
  const [adminQuery, setAdminQuery] = useState('');
  const [adminCategory, setAdminCategory] = useState('ALL');
  const [adminConfirm, setAdminConfirm] = useState('ALL');
  const [adminPage, setAdminPage] = useState(1);

  // CSV Import Preview
  const [showImport, setShowImport] = useState(false);
  const [csvText, setCsvText] = useState(
    'product,process_step,question,answer\nCC,Phát hành thẻ,Thời gian giao thẻ vật lý tại Hà Nội và TP.HCM,Thẻ vật lý được giao trong 3-5 ngày làm việc tại khu vực nội thành.',
  );
  const [previewRows, setPreviewRows] = useState<
    {
      rowNumber: number;
      product: ProductCode;
      processStep: string;
      question: string;
      answer: string;
      errors: string[];
      duplicateFaqId: string | null;
      valid: boolean;
    }[]
  >([]);

  const allowedRoles: Role[] = ['FAQ_OWNER', 'APPROVER', 'PTKD', 'ADMIN', 'SUPPORT_OWNER'];
  const isAuthorized = currentUser && allowedRoles.includes(currentUser.role);

  async function load() {
    if (!isAuthorized) return;
    setLoading(true);
    try {
      const d = await apiFetch<{
        faqs: FaqRecord[];
        versions: FaqVersionRecord[];
        owners: RoutingOwner[];
      }>('/api/admin/faqs');
      setFaqs(d.faqs);
      setVersions(d.versions);
      setOwners(d.owners);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Không tải được dữ liệu tri thức.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [currentUser]);

  useEffect(() => {
    if (proposedFromRequest) {
      setShowCreate(true);
      setQuestion(proposedFromRequest.title);
      setProduct(proposedFromRequest.product);
      setProcessStep(proposedFromRequest.processStep);
      setErrorCodes(proposedFromRequest.errorCode);
      setDefaultOwnerId(proposedFromRequest.ownerId);
      setSource(`Đề xuất từ yêu cầu ${proposedFromRequest.requestId}`);
    }
  }, [proposedFromRequest]);

  if (!currentUser) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <Lock className="mx-auto h-9 w-9 text-slate-400" />
        <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
          Quản trị Tri thức yêu cầu đăng nhập
        </h2>
        <button
          type="button"
          onClick={onRequireLogin}
          className="mt-4 rounded-lg bg-emerald-700 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-800"
        >
          Đăng nhập
        </button>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-900">
        Tài khoản vai trò <strong>{roleLabel(currentUser.role)}</strong> không có quyền quản trị kho tri thức.
      </div>
    );
  }

  async function handleCreateDraft(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    setMsg('');
    try {
      const res = await apiFetch<{ faq: FaqRecord }>('/api/admin/faqs', {
        method: 'POST',
        body: JSON.stringify({
          question,
          answer,
          product,
          processStep,
          contentType,
          source,
          errorCodes,
          keywords,
          defaultOwnerId,
        }),
      });
      setMsg(`Đã tạo bản nháp ${res.faq.faqId} với luồng phê duyệt ${contentType}.`);
      setShowCreate(false);
      setQuestion('');
      setAnswer('');
      onClearProposal();
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Không thể tạo bản nháp.');
    }
  }

  async function handleApprove(faqId: string) {
    setErr('');
    setMsg('');
    try {
      await apiFetch(`/api/admin/faqs/${faqId}/approve`, {
        method: 'POST',
        body: JSON.stringify({ comment: 'Đã kiểm tra và phê duyệt bước hiện tại.' }),
      });
      setMsg(`Đã ghi nhận phê duyệt cho ${faqId}.`);
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Không thể phê duyệt.');
    }
  }

  async function handlePublish(faqId: string) {
    setErr('');
    setMsg('');
    try {
      await apiFetch(`/api/admin/faqs/${faqId}/publish`, {
        method: 'POST',
        body: JSON.stringify({ changeReason: 'Phát hành phiên bản đã hoàn tất phê duyệt đa cấp' }),
      });
      setMsg(`Đã phát hành phiên bản mới cho ${faqId}. Các phiên bản cũ được lưu lịch sử Superseded.`);
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Không thể phát hành.');
    }
  }

  async function handleRetire(faqId: string) {
    setErr('');
    setMsg('');
    try {
      await apiFetch(`/api/admin/faqs/${faqId}/retire`, { method: 'POST' });
      setMsg(`Đã ngừng hiệu lực ${faqId}. Nội dung vẫn được giữ lại để đối soát.`);
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Không thể ngừng hiệu lực.');
    }
  }

  async function handlePreviewImport() {
    setErr('');
    try {
      const res = await apiFetch<{ rows: typeof previewRows }>('/api/admin/faqs/import-preview', {
        method: 'POST',
        body: JSON.stringify({ csvText }),
      });
      setPreviewRows(res.rows);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Lỗi kiểm tra CSV.');
    }
  }

  async function handleCommitImport() {
    const valid = previewRows.filter((r) => r.valid);
    if (valid.length === 0) return;
    const res = await apiFetch<{ importedCount: number }>('/api/admin/faqs/import-commit', {
      method: 'POST',
      body: JSON.stringify({ rows: valid }),
    });
    setMsg(`Đã nhập thành công ${res.importedCount} bản nháp FAQ từ CSV.`);
    setPreviewRows([]);
    setShowImport(false);
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900">
            Quản trị Tri thức & Phê duyệt đa cấp
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Mọi bản cập nhật phát hành tạo phiên bản mới không ghi đè lịch sử. Hỗ trợ kiểm tra trùng lặp khi nhập CSV.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowImport((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5" />
            Nhập CSV (Kiểm tra trước)
          </button>
          <button
            type="button"
            onClick={() => setShowCreate((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            Soạn thảo FAQ mới
          </button>
        </div>
      </div>

      {msg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>{msg}</span>
        </div>
      )}
      {err && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">
          <AlertTriangle className="h-4 w-4 shrink-0 text-red-700" />
          <span>{err}</span>
        </div>
      )}

      {/* CSV Import Preview */}
      {showImport && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-emerald-700" />
            <h2 className="font-display text-base font-semibold text-slate-900">
              Kiểm tra dữ liệu nhập CSV & Phát hiện trùng lặp
            </h2>
          </div>
          <textarea
            rows={4}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            className="w-full rounded-lg border border-slate-300 p-3 font-mono text-xs text-slate-900"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handlePreviewImport}
              className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
            >
              Chạy kiểm tra hợp lệ
            </button>
            {previewRows.some((r) => r.valid) && (
              <button
                type="button"
                onClick={handleCommitImport}
                className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800"
              >
                Nhập {previewRows.filter((r) => r.valid).length} dòng hợp lệ thành Bản nháp
              </button>
            )}
          </div>
          {previewRows.length > 0 && (
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2">Dòng</th>
                    <th className="px-3 py-2">Sản phẩm</th>
                    <th className="px-3 py-2">Câu hỏi</th>
                    <th className="px-3 py-2">Kiểm tra & Trùng lặp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {previewRows.map((r) => (
                    <tr key={r.rowNumber}>
                      <td className="px-3 py-2 font-mono">{r.rowNumber}</td>
                      <td className="px-3 py-2">{r.product}</td>
                      <td className="px-3 py-2">{r.question}</td>
                      <td className="px-3 py-2">
                        {r.errors.length > 0 ? (
                          <span className="text-red-700">{r.errors.join('; ')}</span>
                        ) : r.duplicateFaqId ? (
                          <span className="text-amber-800">
                            Cảnh báo trùng với {r.duplicateFaqId}
                          </span>
                        ) : (
                          <span className="text-emerald-700">Hợp lệ</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Create Draft FAQ */}
      {showCreate && (
        <form onSubmit={handleCreateDraft} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-base font-semibold text-slate-900">
            Soạn thảo bản nháp FAQ mới
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Sản phẩm</label>
              <select
                value={product}
                onChange={(e) => setProduct(e.target.value as ProductCode)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="CC">CC</option>
                <option value="UPL">UPL</option>
                <option value="OD">OD</option>
                <option value="JarvisX/IT">JarvisX/IT</option>
                <option value="Chung ĐVKD">Chung ĐVKD</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Loại nội dung (Cấp duyệt)</label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value as FaqContentType)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="Policy">Chính sách (3 cấp duyệt)</option>
                <option value="Process">Quy trình (2 cấp duyệt)</option>
                <option value="System/IT">Hệ thống / IT (2 cấp duyệt)</option>
                <option value="General">Thông tin chung (1 cấp PTKD)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Bước nghiệp vụ</label>
              <input
                type="text"
                value={processStep}
                onChange={(e) => setProcessStep(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Đầu mối chuyển tiếp</label>
              <select
                value={defaultOwnerId}
                onChange={(e) => setDefaultOwnerId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                {owners.map((o) => (
                  <option key={o.ownerId} value={o.ownerId}>
                    {o.ownerId} · {o.ownerName}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Câu hỏi chính tắc *</label>
            <input
              type="text"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Nội dung hướng dẫn *</label>
            <textarea
              rows={4}
              required
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Nguồn tham chiếu</label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="VD: Quy trình QT-CC-015"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Mã lỗi (cách nhau dấu phẩy)</label>
              <input
                type="text"
                value={errorCodes}
                onChange={(e) => setErrorCodes(e.target.value)}
                placeholder="VD: ERR-CC-404"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Từ khóa tìm kiếm</label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="VD: thẻ phụ, kích hoạt"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setShowCreate(false);
                onClearProposal();
              }}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-700 px-5 py-2 text-xs font-medium text-white hover:bg-emerald-800"
            >
              Lưu bản nháp
            </button>
          </div>
        </form>
      )}

      {/* Filter bar for 150+ FAQs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={adminQuery}
            onChange={(e) => {
              setAdminQuery(e.target.value);
              setAdminPage(1);
            }}
            placeholder="Lọc theo mã FAQ, câu hỏi, chủ đề…"
            className="w-64 rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
          />
          <select
            value={adminCategory}
            onChange={(e) => {
              setAdminCategory(e.target.value);
              setAdminPage(1);
            }}
            aria-label="Lọc nhóm FAQ"
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800"
          >
            <option value="ALL">Tất cả nhóm ({faqs.length})</option>
            {Array.from(new Set(faqs.map((f) => f.category))).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select
            value={adminConfirm}
            onChange={(e) => {
              setAdminConfirm(e.target.value);
              setAdminPage(1);
            }}
            aria-label="Lọc trạng thái xác nhận"
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800"
          >
            <option value="ALL">Mọi trạng thái xác nhận</option>
            <option value="Confirmed">Đã xác nhận</option>
            <option value="Partially Confirmed">Xác nhận một phần</option>
            <option value="Pending">Đang chờ xác nhận</option>
            <option value="Conflicting">Có xung đột</option>
            <option value="No Answer">Chưa có câu trả lời</option>
            <option value="Expired">Đã hết hiệu lực</option>
          </select>
        </div>
        <span className="text-slate-500 tabular-nums">
          Tổng kho tri thức: <strong className="text-slate-900">{faqs.length}</strong> FAQ
        </span>
      </div>

      {/* FAQ Master Dense Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Mã FAQ</th>
                <th className="px-4 py-3 font-semibold">Câu hỏi & Sản phẩm</th>
                <th className="px-4 py-3 font-semibold">Xác nhận / Phát hành</th>
                <th className="px-4 py-3 font-semibold">Chuỗi phê duyệt</th>
                <th className="px-4 py-3 font-semibold">Hiệu lực & Phiên bản</th>
                <th className="px-4 py-3 text-right font-semibold">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : (() => {
                const normQ = adminQuery.trim().toLowerCase();
                const filtered = faqs.filter((f) => {
                  if (adminCategory !== 'ALL' && f.category !== adminCategory) return false;
                  if (adminConfirm !== 'ALL' && f.confirmStatus !== adminConfirm) return false;
                  if (
                    normQ &&
                    !`${f.faqId} ${f.question} ${f.subCategory} ${f.ownerUnit} ${f.errorCodes.join(' ')}`
                      .toLowerCase()
                      .includes(normQ)
                  ) {
                    return false;
                  }
                  return true;
                });
                const pageSize = 25;
                const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
                const safePage = Math.min(adminPage, totalPages);
                const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);
                if (pageItems.length === 0) {
                  return (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                        Không có FAQ nào khớp với bộ lọc hiện tại.
                      </td>
                    </tr>
                  );
                }
                return pageItems.map((faq) => {
                  const allApproved = faq.approvalChain.every((s) => s.status === 'Approved');
                  const nextPending = faq.approvalChain.find((s) => s.status === 'Pending');
                  const canPtkdOrAdmin = currentUser.role === 'PTKD' || currentUser.role === 'ADMIN';
                  return (
                    <tr key={faq.faqId} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 align-top font-mono font-semibold text-slate-800 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onOpenFaq(faq.faqId)}
                          className="text-emerald-800 hover:underline"
                        >
                          {faq.faqId}
                        </button>
                      </td>
                      <td className="max-w-xs px-4 py-3 align-top">
                        <p className="font-medium text-slate-900 line-clamp-2">{faq.question}</p>
                        <p className="mt-1 text-slate-500">
                          {faq.category} · {faq.processStep} · {faq.contentType}
                        </p>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="flex flex-col items-start gap-1.5">
                          <FaqConfirmBadge status={faq.confirmStatus} />
                          <PublishStatusBadge status={faq.publishStatus} />
                        </div>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="space-y-1">
                          {faq.approvalChain.map((step) => (
                            <div key={step.stepOrder} className="flex items-center gap-1.5 text-[11px]">
                              <span
                                className={`font-medium ${
                                  step.status === 'Approved' ? 'text-emerald-700' : 'text-amber-700'
                                }`}
                              >
                                {step.stepOrder}. {step.requiredRole}:
                              </span>
                              <span className="text-slate-600">
                                {step.status === 'Approved' ? `Đã duyệt (${step.actedBy})` : 'Chờ duyệt'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 align-top font-mono tabular-nums text-slate-600 whitespace-nowrap">
                        <div>v{faq.versionLabel || faq.versionCurrent}</div>
                        <div>
                          {formatDate(faq.validFrom)} → {formatDate(faq.validTo)}
                        </div>
                      </td>
                      <td className="px-4 py-3 align-top text-right whitespace-nowrap">
                        <div className="flex flex-col items-end gap-1.5">
                          {nextPending && (
                            <button
                              type="button"
                              onClick={() => handleApprove(faq.faqId)}
                              className="rounded border border-sky-300 bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-900 hover:bg-sky-100"
                            >
                              Duyệt bước {nextPending.stepOrder} ({nextPending.requiredRole})
                            </button>
                          )}
                          {allApproved && faq.publishStatus !== 'Published' && canPtkdOrAdmin && (
                            <button
                              type="button"
                              onClick={() => handlePublish(faq.faqId)}
                              className="rounded bg-emerald-700 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-emerald-800"
                            >
                              Phát hành phiên bản
                            </button>
                          )}
                          {faq.publishStatus === 'Published' && canPtkdOrAdmin && (
                            <button
                              type="button"
                              onClick={() => handleRetire(faq.faqId)}
                              className="rounded border border-red-200 bg-white px-2.5 py-1 text-[11px] font-medium text-red-700 hover:bg-red-50"
                            >
                              Ngừng hiệu lực
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedFaqForVersions(faq)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900"
                          >
                            <History className="h-3 w-3" />
                            Lịch sử phiên bản
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                });
              })()}
            </tbody>
          </table>
        </div>
        {(() => {
          const normQ = adminQuery.trim().toLowerCase();
          const filteredCount = faqs.filter((f) => {
            if (adminCategory !== 'ALL' && f.category !== adminCategory) return false;
            if (adminConfirm !== 'ALL' && f.confirmStatus !== adminConfirm) return false;
            if (
              normQ &&
              !`${f.faqId} ${f.question} ${f.subCategory} ${f.ownerUnit} ${f.errorCodes.join(' ')}`
                .toLowerCase()
                .includes(normQ)
            ) {
              return false;
            }
            return true;
          }).length;
          const totalPages = Math.max(1, Math.ceil(filteredCount / 25));
          if (filteredCount <= 25) return null;
          const safePage = Math.min(adminPage, totalPages);
          return (
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
              <span className="tabular-nums">
                Hiển thị trang {safePage}/{totalPages} ({filteredCount} kết quả)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setAdminPage((p) => Math.max(1, p - 1))}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                >
                  Trang trước
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setAdminPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                >
                  Trang sau
                </button>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Version Diff / History Modal */}
      {selectedFaqForVersions && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Lịch sử phiên bản: {selectedFaqForVersions.faqId}
            </h2>
            <button
              type="button"
              onClick={() => setSelectedFaqForVersions(null)}
              className="text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              Đóng
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {versions.filter((v) => v.faqId === selectedFaqForVersions.faqId).length === 0 ? (
              <p className="text-xs text-slate-500">Chưa có lịch sử thay thế phiên bản cho FAQ này.</p>
            ) : (
              versions
                .filter((v) => v.faqId === selectedFaqForVersions.faqId)
                .map((v) => (
                  <div key={v.versionId} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-semibold text-slate-900">
                        v{v.versionNumber} · {v.versionId}
                      </span>
                      <PublishStatusBadge status={v.publishStatus} />
                    </div>
                    <p className="mt-2 whitespace-pre-line text-slate-800">{v.answer}</p>
                    <p className="mt-2 text-slate-500 tabular-nums">
                      Lý do: {v.changeReason} · Bởi {v.changedBy} · {formatDateTime(v.createdAt)}
                    </p>
                  </div>
                ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// Screen 10: Routing, Users & Audit Admin
// ==========================================
export function RoutingAndSystemAdminView({
  currentUser,
  onRequireLogin,
}: {
  currentUser: UserAccount | null;
  onRequireLogin: () => void;
}) {
  const [subTab, setSubTab] = useState<'owners' | 'rules' | 'users' | 'audit'>('owners');
  const [owners, setOwners] = useState<RoutingOwner[]>([]);
  const [rules, setRules] = useState<RoutingRule[]>([]);
  const [users, setUsers] = useState<(UserAccount & { hasPassword: boolean })[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  // Simulator state
  const [simProduct, setSimProduct] = useState<ProductCode>('CC');
  const [simStep, setSimStep] = useState('Phát hành thẻ');
  const [simType, setSimType] = useState<IssueType>('Hệ thống');
  const [simCode, setSimCode] = useState('ERR-CC-403');
  const [simResult, setSimResult] = useState<RoutingEvaluationResult | null>(null);

  // New rule state
  const [newRuleProduct, setNewRuleProduct] = useState<ProductCode>('CC');
  const [newRuleStep, setNewRuleStep] = useState('Hạn mức');
  const [newRuleType, setNewRuleType] = useState<IssueType>('Chính sách');
  const [newRuleOwner, setNewRuleOwner] = useState('OWN-05');
  const [newRuleReason, setNewRuleReason] = useState('');

  // New user state (ADMIN only)
  const [uName, setUName] = useState('');
  const [uEmail, setUEmail] = useState('');
  const [uUnit, setUUnit] = useState('CN Hà Nội');
  const [uRole, setURole] = useState<Role>('SUPPORT_OWNER');
  const [uOwner, setUOwner] = useState('OWN-01');
  const [uPass, setUPass] = useState('');

  const isAllowed = currentUser && ['ADMIN', 'BDM', 'PTKD'].includes(currentUser.role);

  async function loadAll() {
    if (!isAllowed) return;
    try {
      const rData = await apiFetch<{ owners: RoutingOwner[]; rules: RoutingRule[] }>('/api/admin/routing');
      setOwners(rData.owners);
      setRules(rData.rules);

      if (currentUser?.role === 'ADMIN') {
        const uData = await apiFetch<{ users: (UserAccount & { hasPassword: boolean })[] }>('/api/admin/users');
        setUsers(uData.users);
      }
      const aData = await apiFetch<{ auditLogs: AuditLogRecord[] }>('/api/admin/audit');
      setAuditLogs(aData.auditLogs);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Không tải được dữ liệu cấu hình.');
    }
  }

  useEffect(() => {
    loadAll();
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <Lock className="mx-auto h-9 w-9 text-slate-400" />
        <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
          Quản trị Phân luồng & Hệ thống yêu cầu đăng nhập
        </h2>
        <button
          type="button"
          onClick={onRequireLogin}
          className="mt-4 rounded-lg bg-emerald-700 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-800"
        >
          Đăng nhập
        </button>
      </div>
    );
  }

  if (!isAllowed) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-900">
        Tài khoản vai trò <strong>{roleLabel(currentUser.role)}</strong> không có quyền quản trị phân luồng & hệ thống.
      </div>
    );
  }

  async function runSimulator() {
    const res = await apiFetch<RoutingEvaluationResult>('/api/routing/evaluate', {
      method: 'POST',
      body: JSON.stringify({
        product: simProduct,
        processStep: simStep,
        issueType: simType,
        errorCode: simCode,
      }),
    });
    setSimResult(res);
  }

  async function handleCreateRule(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    setMsg('');
    try {
      await apiFetch('/api/admin/routing-rules', {
        method: 'POST',
        body: JSON.stringify({
          product: newRuleProduct,
          processStep: newRuleStep,
          issueType: newRuleType,
          ownerId: newRuleOwner,
          reasonTemplate: newRuleReason,
          priority: 'Normal' as RequestPriority,
          requiredFields: ['Mã hồ sơ tham chiếu', 'Mô tả lỗi'],
        }),
      });
      setNewRuleReason('');
      setMsg('Đã thêm quy tắc định tuyến mới gắn với đầu mối được phê duyệt.');
      await loadAll();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Lỗi tạo quy tắc.');
    }
  }

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    setMsg('');
    try {
      await apiFetch('/api/admin/users', {
        method: 'POST',
        body: JSON.stringify({
          displayName: uName,
          email: uEmail,
          businessUnit: uUnit,
          role: uRole,
          assignedOwnerId: uRole === 'SUPPORT_OWNER' ? uOwner : undefined,
          password: uPass,
        }),
      });
      setUName('');
      setUEmail('');
      setUPass('');
      setMsg('Đã tạo tài khoản nhân sự với phân quyền máy chủ.');
      await loadAll();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Không thể tạo tài khoản.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900">
            Quản trị Phân luồng (8 đầu mối), Phân quyền & Kiểm toán
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Hệ thống khóa cứng đúng 8 đầu mối phê duyệt (không có đầu mối thứ 9 hay hàng đợi “Khác”).
          </p>
        </div>

        <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 text-xs">
          <button
            type="button"
            onClick={() => setSubTab('owners')}
            className={`rounded-md px-3 py-1.5 font-medium whitespace-nowrap ${
              subTab === 'owners' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            8 Đầu mối ({owners.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('rules')}
            className={`rounded-md px-3 py-1.5 font-medium whitespace-nowrap ${
              subTab === 'rules' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Ma trận & Mô phỏng
          </button>
          {currentUser.role === 'ADMIN' && (
            <button
              type="button"
              onClick={() => setSubTab('users')}
              className={`rounded-md px-3 py-1.5 font-medium whitespace-nowrap ${
                subTab === 'users' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Người dùng & Vai trò
            </button>
          )}
          <button
            type="button"
            onClick={() => setSubTab('audit')}
            className={`rounded-md px-3 py-1.5 font-medium whitespace-nowrap ${
              subTab === 'audit' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Nhật ký kiểm toán
          </button>
        </div>
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">{msg}</div>
      )}
      {err && <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">{err}</div>}

      {subTab === 'owners' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>
                Tên chính thức và kênh liên hệ của 8 đầu mối đang hiển thị theo bộ định danh Pilot Placeholder (OWN-01 đến OWN-08) chờ Product Owner xác nhận cuối cùng. Không được phép thêm đầu mối thứ 9 hoặc nhóm “Khác”.
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Mã đầu mối</th>
                  <th className="px-4 py-3 font-semibold">Tên đầu mối phê duyệt</th>
                  <th className="px-4 py-3 font-semibold">Đơn vị phụ trách</th>
                  <th className="px-4 py-3 font-semibold">Kênh tiếp nhận</th>
                  <th className="px-4 py-3 font-semibold">Hiệu lực</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {owners.map((o) => (
                  <tr key={o.ownerId}>
                    <td className="px-4 py-3 font-mono font-semibold text-emerald-800">{o.ownerId}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{o.ownerName}</td>
                    <td className="px-4 py-3 text-slate-600">{o.ownerUnit}</td>
                    <td className="px-4 py-3 text-slate-600">{o.contactChannel}</td>
                    <td className="px-4 py-3 font-mono tabular-nums text-slate-600">
                      {formatDate(o.effectiveFrom)} – {formatDate(o.effectiveTo)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'rules' && (
        <div className="space-y-6">
          {/* Test Routing Simulator */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-emerald-700" />
              <h2 className="font-display text-base font-semibold text-slate-900">
                Kiểm thử định tuyến (Routing Simulator)
              </h2>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
              <select
                value={simProduct}
                onChange={(e) => setSimProduct(e.target.value as ProductCode)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="CC">CC</option>
                <option value="UPL">UPL</option>
                <option value="OD">OD</option>
                <option value="JarvisX/IT">JarvisX/IT</option>
                <option value="Chung ĐVKD">Chung ĐVKD</option>
              </select>
              <input
                type="text"
                value={simStep}
                onChange={(e) => setSimStep(e.target.value)}
                placeholder="Bước nghiệp vụ"
                className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <select
                value={simType}
                onChange={(e) => setSimType(e.target.value as IssueType)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="Hệ thống">Hệ thống</option>
                <option value="Quy trình">Quy trình</option>
                <option value="Chính sách">Chính sách</option>
                <option value="Phân quyền">Phân quyền</option>
                <option value="Chứng từ">Chứng từ</option>
                <option value="Giao dịch">Giao dịch</option>
                <option value="Ngoại lệ">Ngoại lệ</option>
              </select>
              <input
                type="text"
                value={simCode}
                onChange={(e) => setSimCode(e.target.value)}
                placeholder="Mã lỗi (nếu có)"
                className="rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
              />
              <button
                type="button"
                onClick={runSimulator}
                className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800"
              >
                Chạy kiểm thử
              </button>
            </div>
            {simResult && (
              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
                <p className="font-semibold text-slate-900">
                  Kết quả ({simResult.status}):{' '}
                  {simResult.owner ? `${simResult.owner.ownerId} · ${simResult.owner.ownerName}` : 'Cần làm rõ thêm'}
                </p>
                <p className="mt-1 text-slate-700">{simResult.reason}</p>
              </div>
            )}
          </div>

          {/* Add Rule Form */}
          <form onSubmit={handleCreateRule} className="space-y-3 rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-sm font-semibold text-slate-900">Thêm quy tắc định tuyến mới</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
              <select
                value={newRuleProduct}
                onChange={(e) => setNewRuleProduct(e.target.value as ProductCode)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="CC">CC</option>
                <option value="UPL">UPL</option>
                <option value="OD">OD</option>
                <option value="JarvisX/IT">JarvisX/IT</option>
                <option value="Chung ĐVKD">Chung ĐVKD</option>
              </select>
              <input
                type="text"
                required
                value={newRuleStep}
                onChange={(e) => setNewRuleStep(e.target.value)}
                placeholder="Bước nghiệp vụ"
                className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <select
                value={newRuleType}
                onChange={(e) => setNewRuleType(e.target.value as IssueType)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="Chính sách">Chính sách</option>
                <option value="Quy trình">Quy trình</option>
                <option value="Hệ thống">Hệ thống</option>
                <option value="Phân quyền">Phân quyền</option>
                <option value="Chứng từ">Chứng từ</option>
                <option value="Giao dịch">Giao dịch</option>
                <option value="Ngoại lệ">Ngoại lệ</option>
              </select>
              <select
                value={newRuleOwner}
                onChange={(e) => setNewRuleOwner(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                {owners.map((o) => (
                  <option key={o.ownerId} value={o.ownerId}>
                    {o.ownerId} · {o.ownerName}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                required
                value={newRuleReason}
                onChange={(e) => setNewRuleReason(e.target.value)}
                placeholder="Giải thích lý do định tuyến hiển thị cho ĐVKD..."
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap"
              >
                Lưu quy tắc
              </button>
            </div>
          </form>

          {/* Rules Matrix */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Mã quy tắc</th>
                  <th className="px-4 py-3 font-semibold">Điều kiện phân loại</th>
                  <th className="px-4 py-3 font-semibold">Đầu mối đích</th>
                  <th className="px-4 py-3 font-semibold">Lý do hiển thị</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rules.map((r) => (
                  <tr key={r.ruleId}>
                    <td className="px-4 py-3 font-mono font-semibold text-slate-800 whitespace-nowrap">
                      {r.ruleId} (v{r.ruleVersion})
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {r.product} · {r.processStep} · {r.issueType}
                      {r.errorCodePattern && ` · Mã lỗi ${r.errorCodePattern}`}
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-emerald-800">{r.ownerId}</td>
                    <td className="px-4 py-3 text-slate-600">{r.reasonTemplate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'users' && currentUser.role === 'ADMIN' && (
        <div className="space-y-6">
          <form onSubmit={handleCreateUser} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <UserCog className="h-5 w-5 text-emerald-700" />
              <h2 className="font-display text-base font-semibold text-slate-900">
                Cấp tài khoản nhân sự & Phân quyền (ADMIN)
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                required
                value={uName}
                onChange={(e) => setUName(e.target.value)}
                placeholder="Họ và tên"
                className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="email"
                required
                value={uEmail}
                onChange={(e) => setUEmail(e.target.value)}
                placeholder="Email nội bộ"
                className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="text"
                required
                value={uUnit}
                onChange={(e) => setUUnit(e.target.value)}
                placeholder="Đơn vị kinh doanh / HO"
                className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
              <select
                value={uRole}
                onChange={(e) => setURole(e.target.value as Role)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
              >
                <option value="CBBH">CBBH (Frontline)</option>
                <option value="CBQL">CBQL (Quản lý ĐVKD)</option>
                <option value="BDM">BDM (Điều phối kênh)</option>
                <option value="SUPPORT_OWNER">SUPPORT_OWNER (Đầu mối HO)</option>
                <option value="FAQ_OWNER">FAQ_OWNER</option>
                <option value="APPROVER">APPROVER (Phê duyệt FAQ)</option>
                <option value="PTKD">PTKD (Quản trị tri thức)</option>
                <option value="MANAGEMENT">MANAGEMENT (Ban điều hành)</option>
                <option value="ADMIN">ADMIN</option>
              </select>
              {uRole === 'SUPPORT_OWNER' && (
                <select
                  value={uOwner}
                  onChange={(e) => setUOwner(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                >
                  {owners.map((o) => (
                    <option key={o.ownerId} value={o.ownerId}>
                      {o.ownerId} · {o.ownerName}
                    </option>
                  ))}
                </select>
              )}
              <input
                type="password"
                required
                minLength={6}
                value={uPass}
                onChange={(e) => setUPass(e.target.value)}
                placeholder="Mật khẩu (>= 6 ký tự)"
                className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-emerald-700 px-5 py-2 text-xs font-medium text-white hover:bg-emerald-800"
            >
              Tạo tài khoản
            </button>
          </form>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Mã ND</th>
                  <th className="px-4 py-3 font-semibold">Họ tên & Email</th>
                  <th className="px-4 py-3 font-semibold">Đơn vị / Kênh</th>
                  <th className="px-4 py-3 font-semibold">Vai trò & Phạm vi</th>
                  <th className="px-4 py-3 font-semibold">Trạng thái mật khẩu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {users.map((u) => (
                  <tr key={u.userId}>
                    <td className="px-4 py-3 font-mono text-slate-700">{u.userId}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{u.displayName}</div>
                      <div className="text-slate-500">{u.email}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {u.businessUnit} · {u.channel}
                    </td>
                    <td className="px-4 py-3 text-slate-800">
                      {roleLabel(u.role)} ({u.accessScope})
                      {u.assignedOwnerId && ` · ${u.assignedOwnerId}`}
                    </td>
                    <td className="px-4 py-3">
                      {u.hasPassword ? (
                        <span className="text-emerald-700">Đã kích hoạt</span>
                      ) : (
                        <span className="text-slate-500">Chưa đặt mật khẩu</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'audit' && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Thời gian</th>
                <th className="px-4 py-3 font-semibold">Người thực hiện</th>
                <th className="px-4 py-3 font-semibold">Hành động</th>
                <th className="px-4 py-3 font-semibold">Đối tượng</th>
                <th className="px-4 py-3 font-semibold">Chi tiết</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {auditLogs.map((a) => (
                <tr key={a.auditId}>
                  <td className="px-4 py-3 font-mono tabular-nums text-slate-500 whitespace-nowrap">
                    {formatDateTime(a.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-slate-800">
                    {a.actorName} ({a.actorRole})
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-700">{a.action}</td>
                  <td className="px-4 py-3 font-mono text-slate-700">
                    {a.entityType} · {a.entityId}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{a.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ==========================================
// Screen 11: Management Dashboard
// ==========================================
interface DashboardPayload {
  computedAt: string;
  scopeUnit: string;
  availableUnits: string[];
  owners: RoutingOwner[];
  kpis: {
    totalSearches: number;
    searchSuccessRate: number;
    totalFeedbacks: number;
    selfServiceRate: number;
    totalRequests: number;
    openBacklog: number;
    avgFirstResponseMins: number;
    avgResolutionMins: number;
    slaComplianceRate: number;
    firstTimeRoutingAccuracy: number;
    reopenRate: number;
    activeIncidents: number;
  };
  byOwner: { ownerId: string; ownerName: string; total: number; backlog: number }[];
  knowledgeGaps: { query: string; product: string; businessUnit: string; createdAt: string }[];
  faqHealth: {
    confirmedEffective: number;
    pendingOrConflicting: number;
    expiredOrRetired: number;
  };
  metricDefinitions: { name: string; formula: string }[];
}

export function ManagementDashboardView({
  currentUser,
  onRequireLogin,
}: {
  currentUser: UserAccount | null;
  onRequireLogin: () => void;
}) {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [product, setProduct] = useState('ALL');
  const [unit, setUnit] = useState('ALL');
  const [ownerId, setOwnerId] = useState('ALL');
  const [loading, setLoading] = useState(false);

  const isAllowed =
    currentUser && ['MANAGEMENT', 'BDM', 'PTKD', 'ADMIN', 'CBQL'].includes(currentUser.role);

  useEffect(() => {
    if (!isAllowed) return;
    setLoading(true);
    const params = new URLSearchParams({ product, businessUnit: unit, ownerId });
    apiFetch<DashboardPayload>(`/api/dashboard?${params.toString()}`)
      .then((d) => setData(d))
      .finally(() => setLoading(false));
  }, [currentUser, product, unit, ownerId]);

  if (!currentUser) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <Lock className="mx-auto h-9 w-9 text-slate-400" />
        <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
          Bảng điều khiển Quản trị yêu cầu đăng nhập
        </h2>
        <button
          type="button"
          onClick={onRequireLogin}
          className="mt-4 rounded-lg bg-emerald-700 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-800"
        >
          Đăng nhập
        </button>
      </div>
    );
  }

  if (!isAllowed) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-900">
        Tài khoản vai trò <strong>{roleLabel(currentUser.role)}</strong> không có quyền xem bảng điều khiển tổng hợp.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900">
              Bảng điều khiển Vận hành & Chất lượng Tri thức
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Mọi chỉ số được đối soát trực tiếp từ dữ liệu giao dịch thực tế trong hệ thống (không dùng số liệu giả lập).
            </p>
          </div>
          {data && (
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              Độ mới dữ liệu: {formatDateTime(data.computedAt)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 text-xs">
          <select
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5"
          >
            <option value="ALL">Mọi sản phẩm</option>
            <option value="CC">CC</option>
            <option value="UPL">UPL</option>
            <option value="OD">OD</option>
            <option value="JarvisX/IT">JarvisX/IT</option>
          </select>

          {currentUser.role !== 'CBQL' && (
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5"
            >
              <option value="ALL">Tất cả ĐVKD</option>
              {(data?.availableUnits || []).map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          )}

          <select
            value={ownerId}
            onChange={(e) => setOwnerId(e.target.value)}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5"
          >
            <option value="ALL">Tất cả 8 đầu mối</option>
            {(data?.owners || []).map((o) => (
              <option key={o.ownerId} value={o.ownerId}>
                {o.ownerId} · {o.ownerName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading || !data ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : (
        <>
          {/* KPI Strip */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Tỷ lệ tìm kiếm thành công</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {data.kpis.searchSuccessRate}%
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                Trên tổng {data.kpis.totalSearches} lượt tìm kiếm
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Tỷ lệ tự phục vụ (Xác nhận rõ)</p>
              <p className="mt-2 font-mono text-2xl font-bold text-emerald-800 tabular-nums">
                {data.kpis.selfServiceRate}%
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                Từ {data.kpis.totalFeedbacks} phản hồi hữu ích/chưa đạt
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Yêu cầu tồn đọng / Tổng số</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {data.kpis.openBacklog} / {data.kpis.totalRequests}
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                Tuân thủ SLA: {data.kpis.slaComplianceRate}% · Mở lại: {data.kpis.reopenRate}%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Định tuyến đúng lần đầu</p>
              <p className="mt-2 font-mono text-2xl font-bold text-teal-800 tabular-nums">
                {data.kpis.firstTimeRoutingAccuracy}%
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                Phản hồi đầu TB: {data.kpis.avgFirstResponseMins} phút · Xử lý: {data.kpis.avgResolutionMins} phút
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Workload by 8 Approved Owners */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-emerald-700" />
                <h2 className="font-display text-sm font-semibold text-slate-900">
                  Khối lượng xử lý theo 8 đầu mối phê duyệt
                </h2>
              </div>
              <div className="mt-4 space-y-3">
                {data.byOwner.map((row) => {
                  const pct = data.kpis.totalRequests > 0 ? Math.round((row.total / data.kpis.totalRequests) * 100) : 0;
                  return (
                    <div key={row.ownerId} className="space-y-1 text-xs">
                      <div className="flex justify-between gap-2">
                        <span className="truncate font-medium text-slate-800">
                          <span className="font-mono text-slate-500">{row.ownerId}</span> · {row.ownerName}
                        </span>
                        <span className="font-mono tabular-nums text-slate-700 shrink-0">
                          {row.total} phiếu ({row.backlog} tồn)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full bg-emerald-700" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Knowledge Health & Unresolved Gaps */}
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-700" />
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Sức khỏe Kho Tri thức
                  </h2>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                    <div className="font-mono text-xl font-bold text-emerald-800 tabular-nums">
                      {data.faqHealth.confirmedEffective}
                    </div>
                    <div className="mt-0.5 text-emerald-900">Xác nhận & Hiệu lực</div>
                  </div>
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                    <div className="font-mono text-xl font-bold text-amber-800 tabular-nums">
                      {data.faqHealth.pendingOrConflicting}
                    </div>
                    <div className="mt-0.5 text-amber-900">Chờ duyệt / Xung đột</div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="font-mono text-xl font-bold text-slate-700 tabular-nums">
                      {data.faqHealth.expiredOrRetired}
                    </div>
                    <div className="mt-0.5 text-slate-600">Hết hiệu lực</div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-amber-700" />
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Khoảng trống tri thức chưa có kết quả ({data.knowledgeGaps.length})
                  </h2>
                </div>
                {data.knowledgeGaps.length === 0 ? (
                  <p className="mt-3 text-xs text-slate-500">Chưa ghi nhận truy vấn tìm kiếm không có kết quả.</p>
                ) : (
                  <ul className="mt-3 divide-y divide-slate-100 text-xs">
                    {data.knowledgeGaps.map((g, idx) => (
                      <li key={idx} className="flex items-center justify-between gap-2 py-2">
                        <span className="font-medium text-slate-800">“{g.query}”</span>
                        <span className="text-slate-500 tabular-nums shrink-0">
                          {g.product} · {g.businessUnit}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Metric Definitions */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-xs font-semibold text-slate-700">
              Định nghĩa công thức đo lường KPI
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              {data.metricDefinitions.map((m) => (
                <div key={m.name} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                  <p className="font-semibold text-slate-900">{m.name}</p>
                  <p className="mt-0.5 text-slate-600">{m.formula}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

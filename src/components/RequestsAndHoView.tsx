import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookPlus,
  CheckCircle2,
  ClipboardList,
  Link2,
  Lock,
  MessageSquare,
  RefreshCw,
  Search,
  Send,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import {
  PriorityBadge,
  RequestStatusBadge,
  formatDateTime,
  roleLabel,
} from './StatusBadge';
import type {
  FaqRecord,
  IncidentRecord,
  RequestHistoryRecord,
  RoutingOwner,
  SupportRequest,
  UserAccount,
} from '../../shared/types';

interface RequestDetailPayload {
  request: SupportRequest;
  history: RequestHistoryRecord[];
  owner: RoutingOwner | null;
  linkedFaq: FaqRecord | null;
  linkedIncident: IncidentRecord | null;
}

export function RequestsAndHoView({
  mode,
  currentUser,
  selectedRequestId,
  onSelectRequest,
  onOpenFaq,
  onGoCreate,
  onProposeFaqFromRequest,
  onRequireLogin,
}: {
  mode: 'requests' | 'ho';
  currentUser: UserAccount | null;
  selectedRequestId: string | null;
  onSelectRequest: (id: string | null) => void;
  onOpenFaq: (faqId: string) => void;
  onGoCreate: () => void;
  onProposeFaqFromRequest: (req: SupportRequest) => void;
  onRequireLogin: () => void;
}) {
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [owners, setOwners] = useState<RoutingOwner[]>([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [productFilter, setProductFilter] = useState('ALL');
  const [ownerFilter, setOwnerFilter] = useState('ALL');
  const [searchQ, setSearchQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [detail, setDetail] = useState<RequestDetailPayload | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Action states
  const [replyText, setReplyText] = useState('');
  const [reopenReason, setReopenReason] = useState('');
  const [showReopenBox, setShowReopenBox] = useState(false);
  const [hoActionMode, setHoActionMode] = useState<'RESPOND' | 'REQUEST_INFO' | 'INTERNAL_NOTE'>('RESPOND');
  const [reassignOwnerId, setReassignOwnerId] = useState('OWN-01');
  const [linkIncidentId, setLinkIncidentId] = useState('');
  const [incidentsList, setIncidentsList] = useState<IncidentRecord[]>([]);
  const [actionBusy, setActionBusy] = useState(false);
  const [actionMsg, setActionMsg] = useState('');

  const isHoAuthorized =
    currentUser && ['SUPPORT_OWNER', 'BDM', 'ADMIN', 'PTKD'].includes(currentUser.role);

  async function loadRequests() {
    if (!currentUser) return;
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({
        scope: mode === 'ho' ? 'ho' : 'default',
        status: statusFilter,
        product: productFilter,
        ownerId: ownerFilter,
        q: searchQ,
      });
      const data = await apiFetch<{ requests: SupportRequest[]; owners: RoutingOwner[] }>(
        `/api/requests?${params.toString()}`,
      );
      setRequests(data.requests);
      setOwners(data.owners);
      if (!selectedRequestId && data.requests.length > 0) {
        onSelectRequest(data.requests[0].requestId);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không tải được danh sách yêu cầu.');
    } finally {
      setLoading(false);
    }
  }

  async function loadDetail(reqId: string) {
    if (!currentUser) return;
    setLoadingDetail(true);
    try {
      const d = await apiFetch<RequestDetailPayload>(`/api/requests/${reqId}`);
      setDetail(d);
      setReassignOwnerId(d.request.ownerId);
    } catch {
      setDetail(null);
    } finally {
      setLoadingDetail(false);
    }
  }

  useEffect(() => {
    loadRequests();
    if (mode === 'ho' && currentUser) {
      apiFetch<{ incidents: IncidentRecord[] }>('/api/incidents')
        .then((d) => setIncidentsList(d.incidents))
        .catch(() => {});
    }
  }, [mode, currentUser, statusFilter, productFilter, ownerFilter]);

  useEffect(() => {
    if (selectedRequestId && currentUser) {
      loadDetail(selectedRequestId);
      setActionMsg('');
      setShowReopenBox(false);
    } else {
      setDetail(null);
    }
  }, [selectedRequestId, currentUser]);

  if (!currentUser) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <Lock className="mx-auto h-9 w-9 text-slate-400" />
        <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
          {mode === 'ho' ? 'Khu vực xử lý Hội sở yêu cầu đăng nhập' : 'Vui lòng đăng nhập để xem yêu cầu của bạn'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Dữ liệu yêu cầu được bảo vệ theo phân quyền đơn vị và vai trò tại máy chủ.
        </p>
        <button
          type="button"
          onClick={onRequireLogin}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
        >
          Đăng nhập
        </button>
      </div>
    );
  }

  if (mode === 'ho' && !isHoAuthorized) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-900">
        Tài khoản với vai trò <strong>{roleLabel(currentUser.role)}</strong> không có quyền truy cập hàng đợi xử lý Hội sở.
      </div>
    );
  }

  async function runTransition(
    actionType: string,
    payload: { content?: string; ownerId?: string; incidentId?: string } = {},
  ) {
    if (!detail) return;
    setActionBusy(true);
    setActionMsg('');
    try {
      await apiFetch(`/api/requests/${detail.request.requestId}/transition`, {
        method: 'POST',
        body: JSON.stringify({ actionType, ...payload }),
      });
      setReplyText('');
      setReopenReason('');
      setShowReopenBox(false);
      setActionMsg('Đã cập nhật trạng thái và ghi nhận lịch sử yêu cầu.');
      await Promise.all([loadDetail(detail.request.requestId), loadRequests()]);
    } catch (err) {
      setActionMsg(err instanceof Error ? err.message : 'Không thể cập nhật.');
    } finally {
      setActionBusy(false);
    }
  }

  const ownerMap = new Map(owners.map((o) => [o.ownerId, o]));

  return (
    <div className="space-y-5">
      {/* Header & Filters */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900">
              {mode === 'ho'
                ? 'Hàng đợi xử lý Hội sở (8 đầu mối phê duyệt)'
                : 'Yêu cầu hỗ trợ của tôi / Đơn vị'}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              {mode === 'ho'
                ? 'Tách biệt phản hồi công khai tới ĐVKD và ghi chú nội bộ HO. Mọi thao tác đều lưu vết lịch sử.'
                : `Phạm vi hiển thị: ${currentUser.businessUnit} · Vai trò: ${roleLabel(currentUser.role)}`}
            </p>
          </div>
          {mode === 'requests' && (
            <button
              type="button"
              onClick={onGoCreate}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
            >
              Tạo yêu cầu mới
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 text-xs">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') loadRequests();
              }}
              placeholder="Tìm mã REQ, tiêu đề, mã lỗi..."
              className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900"
            />
          </div>

          {mode === 'ho' && (
            <select
              value={ownerFilter}
              onChange={(e) => setOwnerFilter(e.target.value)}
              aria-label="Lọc theo đầu mối"
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800"
            >
              <option value="ALL">Tất cả 8 đầu mối</option>
              {owners.map((o) => (
                <option key={o.ownerId} value={o.ownerId}>
                  {o.ownerId} · {o.ownerName}
                </option>
              ))}
            </select>
          )}

          <select
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            aria-label="Lọc theo sản phẩm"
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800"
          >
            <option value="ALL">Mọi sản phẩm</option>
            <option value="CC">CC</option>
            <option value="UPL">UPL</option>
            <option value="OD">OD</option>
            <option value="JarvisX/IT">JarvisX/IT</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Lọc theo trạng thái"
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800"
          >
            <option value="ALL">Mọi trạng thái</option>
            <option value="New">Mới tạo</option>
            <option value="In Progress">Đang xử lý</option>
            <option value="Waiting for Information">Chờ bổ sung thông tin</option>
            <option value="Information Provided">Đã bổ sung thông tin</option>
            <option value="Responded">Đã phản hồi</option>
            <option value="Completed">Hoàn tất</option>
            <option value="Reopened">Mở lại</option>
          </select>

          <button
            type="button"
            onClick={loadRequests}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Làm mới
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800">{error}</div>
      )}

      {/* Split Master-Detail Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Request List */}
        <div className="space-y-2.5 lg:col-span-5">
          {loading ? (
            [1, 2, 3].map((i) => <div key={i} className="h-24 animate-pulse rounded-xl border border-slate-200 bg-white" />)
          ) : requests.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
              <ClipboardList className="mx-auto h-8 w-8 text-slate-400" />
              <p className="mt-2 text-sm font-medium text-slate-900">Chưa có yêu cầu nào trong bộ lọc này</p>
              <p className="mt-1 text-xs text-slate-500">
                Thử thay đổi bộ lọc hoặc tra cứu hướng dẫn trước khi tạo yêu cầu mới.
              </p>
            </div>
          ) : (
            requests.map((r) => {
              const active = r.requestId === selectedRequestId;
              const owner = ownerMap.get(r.ownerId);
              return (
                <button
                  key={r.requestId}
                  type="button"
                  onClick={() => onSelectRequest(r.requestId)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-emerald-700 bg-emerald-50/40'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-800">{r.requestId}</span>
                    <RequestStatusBadge status={r.status} />
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900 line-clamp-2">{r.title}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span>{r.businessUnit}</span>
                    <span aria-hidden="true">·</span>
                    <span>{r.product}</span>
                    <span aria-hidden="true">·</span>
                    <span>{owner ? owner.ownerId : r.ownerId}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDateTime(r.updatedAt)}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Request Detail & Conversation Timeline */}
        <div className="lg:col-span-7">
          {loadingDetail ? (
            <div className="h-96 animate-pulse rounded-xl border border-slate-200 bg-white p-6" />
          ) : !detail ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              Chọn một yêu cầu ở danh sách bên trái để xem chi tiết và lịch sử xử lý.
            </div>
          ) : (
            <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
              {/* Top Meta */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-900">{detail.request.requestId}</span>
                    <span aria-hidden="true">·</span>
                    <span>{detail.request.businessUnit}</span>
                    <span aria-hidden="true">·</span>
                    <span>{detail.request.requesterName}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                    {detail.request.title}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <RequestStatusBadge status={detail.request.status} />
                  <PriorityBadge priority={detail.request.priority} />
                </div>
              </div>

              {/* Context Grid */}
              <dl className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500">Đầu mối xử lý chính</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {detail.owner ? `${detail.owner.ownerId} · ${detail.owner.ownerName}` : detail.request.ownerId}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Phân loại nghiệp vụ</dt>
                  <dd className="mt-0.5 font-medium text-slate-900">
                    {detail.request.product} · {detail.request.processStep} · {detail.request.issueType}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Hạn SLA ({detail.request.slaPolicyId})</dt>
                  <dd className="mt-0.5 font-mono tabular-nums text-slate-900">
                    {formatDateTime(detail.request.slaDueAt)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Mã lỗi / Liên kết</dt>
                  <dd className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-slate-900">
                    <span>{detail.request.errorCode || '—'}</span>
                    {detail.linkedFaq && (
                      <button
                        type="button"
                        onClick={() => onOpenFaq(detail.linkedFaq!.faqId)}
                        className="text-emerald-800 underline"
                      >
                        {detail.linkedFaq.faqId}
                      </button>
                    )}
                    {detail.linkedIncident && (
                      <span className="text-amber-800">{detail.linkedIncident.incidentId}</span>
                    )}
                  </dd>
                </div>
              </dl>

              {/* Description & Evidence */}
              <div className="space-y-3 text-sm text-slate-800">
                <p className="whitespace-pre-line leading-relaxed">{detail.request.description}</p>
                {Object.keys(detail.request.evidenceFields).length > 0 && (
                  <div className="rounded-lg border border-slate-200 p-3 text-xs">
                    <p className="font-semibold text-slate-700">Thông tin đính kèm theo mẫu:</p>
                    <ul className="mt-1.5 space-y-1">
                      {Object.entries(detail.request.evidenceFields).map(([k, v]) => (
                        <li key={k} className="text-slate-700">
                          <span className="text-slate-500">{k}:</span> <strong>{v || '—'}</strong>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Immutable Event History Timeline */}
              <div className="border-t border-slate-200 pt-4">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  Lịch sử xử lý & Trao đổi ({detail.history.length})
                </h3>
                <div className="mt-3 space-y-3">
                  {detail.history.map((h) => (
                    <div
                      key={h.historyId}
                      className={`rounded-lg border p-3.5 text-xs ${
                        h.visibility === 'internal'
                          ? 'border-amber-200 bg-amber-50/70'
                          : 'border-slate-200 bg-slate-50/60'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 font-medium text-slate-900">
                          <span>{h.actionByName}</span>
                          <span className="text-slate-500">({h.actionRole})</span>
                          {h.visibility === 'internal' && (
                            <span className="rounded border border-amber-300 bg-amber-100 px-1.5 py-0.5 text-[11px] font-semibold text-amber-900">
                              Ghi chú nội bộ HO
                            </span>
                          )}
                        </div>
                        <span className="font-mono tabular-nums text-slate-500">
                          {formatDateTime(h.actionTimestamp)}
                        </span>
                      </div>
                      <p className="mt-1.5 whitespace-pre-line text-sm text-slate-800">{h.actionContent}</p>
                      {h.oldStatus !== h.newStatus && (
                        <p className="mt-1.5 text-[11px] text-slate-500">
                          Trạng thái: {h.oldStatus || 'Khởi tạo'} → <strong>{h.newStatus}</strong>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {actionMsg && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{actionMsg}</span>
                </div>
              )}

              {/* Frontline Requester Actions */}
              {mode === 'requests' && (
                <div className="space-y-4 border-t border-slate-200 pt-4">
                  {detail.request.status !== 'Completed' && (
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-slate-700">
                        Bổ sung thông tin / Phản hồi cho Hội sở
                      </label>
                      <textarea
                        rows={3}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Nhập thông tin bổ sung (không nhập số thẻ đầy đủ/CCCD)..."
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          disabled={actionBusy || !replyText.trim()}
                          onClick={() => runTransition('PROVIDE_INFO', { content: replyText.trim() })}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
                        >
                          <Send className="h-3.5 w-3.5" />
                          Gửi bổ sung thông tin
                        </button>

                        {detail.request.status === 'Responded' && (
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={actionBusy}
                              onClick={() =>
                                runTransition('COMPLETE', {
                                  content: 'ĐVKD xác nhận vấn đề đã được giải quyết hoàn tất.',
                                })
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-900 hover:bg-emerald-100"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Xác nhận hoàn tất
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowReopenBox((s) => !s)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-medium text-red-800 hover:bg-red-50"
                            >
                              Mở lại yêu cầu
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {detail.request.status === 'Completed' && (
                    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                      <span className="text-slate-700">Yêu cầu đã hoàn tất. Nếu vấn đề phát sinh lại, bạn có thể mở lại có lý do.</span>
                      <button
                        type="button"
                        onClick={() => setShowReopenBox((s) => !s)}
                        className="rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-800 hover:bg-slate-100"
                      >
                        Mở lại
                      </button>
                    </div>
                  )}

                  {showReopenBox && (
                    <div className="space-y-2 rounded-lg border border-red-200 bg-red-50 p-3">
                      <label className="block text-xs font-semibold text-red-900">
                        Lý do mở lại yêu cầu (bắt buộc)
                      </label>
                      <input
                        type="text"
                        value={reopenReason}
                        onChange={(e) => setReopenReason(e.target.value)}
                        placeholder="Nêu rõ kết quả chưa xử lý triệt để..."
                        className="w-full rounded-md border border-red-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                      />
                      <button
                        type="button"
                        disabled={actionBusy || !reopenReason.trim()}
                        onClick={() => runTransition('REOPEN', { content: reopenReason.trim() })}
                        className="rounded-md bg-red-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-800 disabled:opacity-50"
                      >
                        Xác nhận mở lại
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Head Office Support Owner Actions */}
              {mode === 'ho' && isHoAuthorized && (
                <div className="space-y-4 border-t border-slate-200 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {detail.request.status === 'New' && (
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() =>
                          runTransition('ACCEPT', { content: 'Đầu mối HO đã tiếp nhận yêu cầu vào xử lý.' })
                        }
                        className="rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-teal-800"
                      >
                        Tiếp nhận xử lý
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onProposeFaqFromRequest(detail.request)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                    >
                      <BookPlus className="h-3.5 w-3.5 text-emerald-700" />
                      Đề xuất cập nhật FAQ từ yêu cầu này
                    </button>
                  </div>

                  {/* Response / Clarification / Internal Note Composer */}
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <div className="mb-3 flex flex-wrap gap-1 rounded-md bg-slate-200/70 p-1">
                      <button
                        type="button"
                        onClick={() => setHoActionMode('RESPOND')}
                        className={`flex-1 rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                          hoActionMode === 'RESPOND' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                        }`}
                      >
                        Phản hồi chính thức ĐVKD
                      </button>
                      <button
                        type="button"
                        onClick={() => setHoActionMode('REQUEST_INFO')}
                        className={`flex-1 rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                          hoActionMode === 'REQUEST_INFO' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                        }`}
                      >
                        Yêu cầu bổ sung thông tin
                      </button>
                      <button
                        type="button"
                        onClick={() => setHoActionMode('INTERNAL_NOTE')}
                        className={`flex-1 rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                          hoActionMode === 'INTERNAL_NOTE' ? 'bg-amber-50 text-amber-950 shadow-xs' : 'text-slate-600'
                        }`}
                      >
                        Ghi chú nội bộ HO (ẩn với ĐVKD)
                      </button>
                    </div>

                    <textarea
                      rows={3}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={
                        hoActionMode === 'INTERNAL_NOTE'
                          ? 'Ghi chú nội bộ giữa các đầu mối HO (không hiển thị cho ĐVKD)...'
                          : hoActionMode === 'REQUEST_INFO'
                            ? 'Nêu rõ thông tin/bằng chứng ĐVKD cần cung cấp thêm...'
                            : 'Nhập hướng dẫn xử lý chính thức gửi ĐVKD...'
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                    />
                    <div className="mt-2.5 flex justify-end">
                      <button
                        type="button"
                        disabled={actionBusy || !replyText.trim()}
                        onClick={() => runTransition(hoActionMode, { content: replyText.trim() })}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium text-white disabled:opacity-50 ${
                          hoActionMode === 'INTERNAL_NOTE'
                            ? 'bg-amber-700 hover:bg-amber-800'
                            : 'bg-emerald-700 hover:bg-emerald-800'
                        }`}
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        {hoActionMode === 'INTERNAL_NOTE'
                          ? 'Lưu ghi chú nội bộ'
                          : hoActionMode === 'REQUEST_INFO'
                            ? 'Gửi yêu cầu bổ sung'
                            : 'Gửi phản hồi ĐVKD'}
                      </button>
                    </div>
                  </div>

                  {/* Reassign within 8 owners & Link Incident */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 p-3">
                      <select
                        value={reassignOwnerId}
                        onChange={(e) => setReassignOwnerId(e.target.value)}
                        aria-label="Chuyển đầu mối"
                        className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-2 py-1.5 text-xs"
                      >
                        {owners.map((o) => (
                          <option key={o.ownerId} value={o.ownerId}>
                            {o.ownerId} · {o.ownerName}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        disabled={actionBusy || reassignOwnerId === detail.request.ownerId}
                        onClick={() =>
                          runTransition('REASSIGN', {
                            ownerId: reassignOwnerId,
                            content: `Chuyển tiếp đầu mối xử lý sang ${reassignOwnerId}.`,
                          })
                        }
                        className="rounded border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100 disabled:opacity-50 whitespace-nowrap"
                      >
                        Chuyển đầu mối
                      </button>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 p-3">
                      <select
                        value={linkIncidentId}
                        onChange={(e) => setLinkIncidentId(e.target.value)}
                        aria-label="Liên kết sự cố"
                        className="min-w-0 flex-1 rounded border border-slate-300 bg-white px-2 py-1.5 text-xs"
                      >
                        <option value="">Chọn sự cố liên kết...</option>
                        {incidentsList.map((inc) => (
                          <option key={inc.incidentId} value={inc.incidentId}>
                            {inc.incidentId} · {inc.title}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        disabled={actionBusy || !linkIncidentId}
                        onClick={() =>
                          runTransition('LINK_INCIDENT', {
                            incidentId: linkIncidentId,
                            content: `Liên kết yêu cầu với sự cố ${linkIncidentId} (không tự đóng phiếu riêng lẻ).`,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100 disabled:opacity-50 whitespace-nowrap"
                      >
                        <Link2 className="h-3.5 w-3.5" />
                        Gắn sự cố
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

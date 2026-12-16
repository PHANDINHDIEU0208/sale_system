import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  ExternalLink,
  Plus,
  Radio,
  ShieldAlert,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import { IncidentStatusBadge, formatDateTime } from './StatusBadge';
import type {
  IncidentRecord,
  IncidentStatus,
  NotificationRecord,
  ProductCode,
  RoutingOwner,
  UserAccount,
} from '../../shared/types';
import type { RequestPrefill } from './GuidedAndCreateRequest';

type IncidentViewItem = IncidentRecord & {
  isSubscribed?: boolean;
  affectedUnitCount: number;
  linkedRequestCount: number;
};

export function IncidentCenterView({
  currentUser,
  onRequireLogin,
  onCreateLinkedRequest,
}: {
  currentUser: UserAccount | null;
  onRequireLogin: () => void;
  onCreateLinkedRequest: (prefill: RequestPrefill) => void;
}) {
  const [incidents, setIncidents] = useState<IncidentViewItem[]>([]);
  const [owners, setOwners] = useState<RoutingOwner[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  // Create incident form (HO only)
  const [newTitle, setNewTitle] = useState('');
  const [newProduct, setNewProduct] = useState<ProductCode>('JarvisX/IT');
  const [newErrorCode, setNewErrorCode] = useState('');
  const [newSymptom, setNewSymptom] = useState('');

  // Update form per incident
  const [selectedIncId, setSelectedIncId] = useState<string | null>(null);
  const [updateMsg, setUpdateMsg] = useState('');
  const [nextStatus, setNextStatus] = useState<IncidentStatus>('Confirmed');

  const isHo = currentUser && ['SUPPORT_OWNER', 'BDM', 'ADMIN'].includes(currentUser.role);

  async function loadIncidents() {
    setLoading(true);
    try {
      const d = await apiFetch<{ incidents: IncidentViewItem[]; owners: RoutingOwner[] }>('/api/incidents');
      setIncidents(d.incidents);
      setOwners(d.owners);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadIncidents();
  }, [currentUser]);

  async function handleSubscribe(incidentId: string) {
    if (!currentUser) {
      onRequireLogin();
      return;
    }
    const res = await apiFetch<{ affectedUnitCount: number }>(`/api/incidents/${incidentId}/subscribe`, {
      method: 'POST',
    });
    setActionMsg(
      `Đã đăng ký theo dõi sự cố ${incidentId} cho ${currentUser.businessUnit} mà không tạo yêu cầu trùng lặp (Tổng đơn vị ảnh hưởng: ${res.affectedUnitCount}).`,
    );
    await loadIncidents();
  }

  async function handleCreateIncident(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch('/api/incidents', {
      method: 'POST',
      body: JSON.stringify({
        title: newTitle,
        product: newProduct,
        errorCode: newErrorCode,
        symptom: newSymptom,
        ownerId: 'OWN-04',
      }),
    });
    setNewTitle('');
    setNewErrorCode('');
    setNewSymptom('');
    setShowCreate(false);
    setActionMsg('Đã khởi tạo hồ sơ sự cố ở trạng thái Đang xác minh.');
    await loadIncidents();
  }

  async function handleHoUpdate(incidentId: string) {
    await apiFetch(`/api/incidents/${incidentId}/action`, {
      method: 'POST',
      body: JSON.stringify({
        status: nextStatus,
        message: updateMsg.trim(),
      }),
    });
    setUpdateMsg('');
    setSelectedIncId(null);
    setActionMsg(
      nextStatus === 'Resolved' || nextStatus === 'Closed'
        ? `Đã cập nhật trạng thái sự cố ${incidentId}. Lưu ý: Các yêu cầu riêng lẻ liên kết vẫn giữ nguyên trạng thái để xử lý dứt điểm.`
        : `Đã phát hành cập nhật công khai cho sự cố ${incidentId}.`,
    );
    await loadIncidents();
  }

  const ownerMap = new Map(owners.map((o) => [o.ownerId, o]));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900">
            Trung tâm Sự cố diện rộng & Thông báo vận hành
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Cập nhật công khai không chứa thông tin nhạy cảm khách hàng. Ngưỡng Pilot: 3 ĐVKD trong 60 phút kích hoạt xác minh; 5 ĐVKD đủ điều kiện thông báo rộng sau khi đầu mối xác nhận.
          </p>
        </div>
        {isHo && (
          <button
            type="button"
            onClick={() => setShowCreate((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Mở hồ sơ sự cố
          </button>
        )}
      </div>

      {showCreate && isHo && (
        <form onSubmit={handleCreateIncident} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-base font-semibold text-slate-900">Khởi tạo sự cố mới (HO Xác minh)</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-700">Tiêu đề sự cố *</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Sản phẩm</label>
              <select
                value={newProduct}
                onChange={(e) => setNewProduct(e.target.value as ProductCode)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="JarvisX/IT">JarvisX/IT</option>
                <option value="CC">CC</option>
                <option value="UPL">UPL</option>
                <option value="OD">OD</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Mã lỗi</label>
              <input
                type="text"
                value={newErrorCode}
                onChange={(e) => setNewErrorCode(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-700">Triệu chứng công khai (không PII) *</label>
              <input
                type="text"
                required
                value={newSymptom}
                onChange={(e) => setNewSymptom(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800"
            >
              Tạo sự cố
            </button>
          </div>
        </form>
      )}

      {actionMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>{actionMsg}</span>
        </div>
      )}

      {loading ? (
        <div className="h-48 animate-pulse rounded-xl border border-slate-200 bg-white" />
      ) : incidents.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Hiện chưa ghi nhận sự cố diện rộng nào đang hoạt động.
        </div>
      ) : (
        <div className="space-y-4">
          {incidents.map((inc) => {
            const owner = ownerMap.get(inc.ownerId);
            return (
              <div key={inc.incidentId} className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-900">{inc.incidentId}</span>
                      <span aria-hidden="true">·</span>
                      <span>{inc.product}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{inc.errorCode}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{inc.affectedUnitCount} ĐVKD bị ảnh hưởng</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{inc.linkedRequestCount} phiếu liên kết</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">{inc.title}</h2>
                  </div>
                  <IncidentStatusBadge status={inc.status} />
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs md:grid-cols-2">
                  <div>
                    <p className="font-semibold text-slate-700">Triệu chứng ghi nhận</p>
                    <p className="mt-1 text-slate-700">{inc.symptom}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700">Thông báo từ Đầu mối xử lý</p>
                    <p className="mt-1 text-slate-700">{inc.publicMessage}</p>
                    <p className="mt-1.5 text-slate-500 tabular-nums">
                      Đầu mối: {owner ? owner.ownerName : inc.ownerId} · Cập nhật tiếp theo: {formatDateTime(inc.nextUpdateAt)}
                    </p>
                  </div>
                </div>

                {/* Public Updates Timeline */}
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-semibold text-slate-700">Nhật ký cập nhật sự cố</p>
                  <div className="space-y-2 border-t border-slate-100 pt-2">
                    {inc.updates.map((u) => (
                      <div key={u.updateId} className="flex flex-col justify-between gap-1 text-xs sm:flex-row">
                        <span className="text-slate-800">
                          <strong>{u.postedBy}:</strong> {u.message}
                        </span>
                        <span className="font-mono tabular-nums text-slate-500 shrink-0">
                          {formatDateTime(u.postedAt)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Frontline Actions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={inc.isSubscribed}
                      onClick={() => handleSubscribe(inc.incidentId)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
                        inc.isSubscribed
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                          : 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                      }`}
                    >
                      {inc.isSubscribed ? <Check className="h-3.5 w-3.5" /> : <Radio className="h-3.5 w-3.5" />}
                      {inc.isSubscribed ? 'Đơn vị đang theo dõi sự cố này' : 'Tôi cũng gặp (Theo dõi cập nhật)'}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onCreateLinkedRequest({
                          product: inc.product,
                          processStep: inc.processStep,
                          issueType: 'Hệ thống',
                          errorCode: inc.errorCode !== 'N/A' ? inc.errorCode : '',
                          ownerId: inc.ownerId,
                          incidentId: inc.incidentId,
                          title: `Hồ sơ cụ thể bị ảnh hưởng bởi ${inc.incidentId}`,
                        })
                      }
                      className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Tạo yêu cầu cho hồ sơ cụ thể
                    </button>
                  </div>

                  {isHo && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIncId(selectedIncId === inc.incidentId ? null : inc.incidentId);
                        setNextStatus(inc.status === 'Detected' ? 'Confirmed' : inc.status);
                      }}
                      className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                    >
                      Quản trị trạng thái / Đăng cập nhật HO
                    </button>
                  )}
                </div>

                {/* HO Incident Control Drawer */}
                {isHo && selectedIncId === inc.incidentId && (
                  <div className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Trạng thái mới</label>
                        <select
                          value={nextStatus}
                          onChange={(e) => setNextStatus(e.target.value as IncidentStatus)}
                          className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        >
                          <option value="Verifying">Đang xác minh</option>
                          <option value="Confirmed">Đã xác nhận sự cố</option>
                          <option value="In Progress">Đang khắc phục</option>
                          <option value="Resolved">Đã khắc phục</option>
                          <option value="Closed">Đã đóng</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-medium text-slate-700">
                          Nội dung cập nhật công khai (tự động che PII)
                        </label>
                        <input
                          type="text"
                          value={updateMsg}
                          onChange={(e) => setUpdateMsg(e.target.value)}
                          placeholder="VD: Đã khôi phục 100% node eKYC, ĐVKD có thể thao tác lại..."
                          className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Lưu ý: Đóng sự cố không tự động đóng các phiếu yêu cầu riêng lẻ.</span>
                      <button
                        type="button"
                        onClick={() => handleHoUpdate(inc.incidentId)}
                        className="rounded-md bg-emerald-700 px-4 py-1.5 font-medium text-white hover:bg-emerald-800"
                      >
                        Lưu & Phát thông báo
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function NotificationCenterView({
  currentUser,
  onRequireLogin,
  onNavigateRecord,
  onReadChange,
}: {
  currentUser: UserAccount | null;
  onRequireLogin: () => void;
  onNavigateRecord: (targetView: string, recordId: string) => void;
  onReadChange: () => void;
}) {
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [groupFilter, setGroupFilter] = useState<'ALL' | 'request' | 'incident' | 'knowledge'>('ALL');
  const [loading, setLoading] = useState(false);

  async function load() {
    if (!currentUser) return;
    setLoading(true);
    try {
      const d = await apiFetch<{ notifications: NotificationRecord[] }>('/api/notifications');
      setNotifications(d.notifications);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <Bell className="mx-auto h-9 w-9 text-slate-400" />
        <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
          Đăng nhập để xem thông báo của bạn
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

  async function markReadAndGo(n: NotificationRecord) {
    if (!n.isRead) {
      await apiFetch(`/api/notifications/${n.notificationId}/read`, { method: 'POST' });
      onReadChange();
    }
    onNavigateRecord(n.targetView, n.recordId);
  }

  const filtered =
    groupFilter === 'ALL' ? notifications : notifications.filter((n) => n.category === groupFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900">Trung tâm Thông báo</h1>
          <p className="mt-1 text-xs text-slate-500">
            Kênh In-App hoạt động trực tiếp; kênh Outlook & Teams sẽ kích hoạt sau khi IT phê duyệt tích hợp.
          </p>
        </div>

        <div className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">
          {(
            [
              { id: 'ALL', label: 'Tất cả' },
              { id: 'request', label: 'Yêu cầu' },
              { id: 'incident', label: 'Sự cố' },
              { id: 'knowledge', label: 'Tri thức' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGroupFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 font-medium whitespace-nowrap ${
                groupFilter === tab.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-40 animate-pulse rounded-xl border border-slate-200 bg-white" />
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Không có thông báo nào trong nhóm này.
        </div>
      ) : (
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {filtered.map((n) => (
            <div
              key={n.notificationId}
              className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between ${
                n.isRead ? 'bg-white' : 'bg-emerald-50/35'
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-slate-700">{n.recordId}</span>
                  <span aria-hidden="true">·</span>
                  <span>{n.channel === 'IN_APP' ? 'In-App (Đã gửi)' : n.channel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatDateTime(n.createdAt)}</span>
                  {!n.isRead && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-emerald-800">Chưa đọc</span>
                    </>
                  )}
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-900">{n.title}</p>
                <p className="mt-0.5 text-xs text-slate-600">{n.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => markReadAndGo(n)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                Mở hồ sơ
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

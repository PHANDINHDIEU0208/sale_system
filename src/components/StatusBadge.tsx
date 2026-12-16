import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileWarning,
  HelpCircle,
  Info,
  RefreshCw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import type {
  ConfirmStatus,
  IncidentStatus,
  PublishStatus,
  RequestPriority,
  RequestStatus,
  Role,
} from '../../shared/types';

export function FaqConfirmBadge({
  status,
  isEffectiveNow = true,
}: {
  status: ConfirmStatus;
  isEffectiveNow?: boolean;
}) {
  if (status === 'Confirmed' && isEffectiveNow) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800 whitespace-nowrap shrink-0">
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
        Đã xác nhận · Hiệu lực
      </span>
    );
  }
  if (status === 'Confirmed' && !isEffectiveNow) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 whitespace-nowrap shrink-0">
        <Clock className="h-3.5 w-3.5 text-amber-600 shrink-0" />
        Đã xác nhận · Chưa/Hết kỳ hiệu lực
      </span>
    );
  }
  if (status === 'Partially Confirmed') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 whitespace-nowrap shrink-0">
        <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
        Xác nhận một phần
      </span>
    );
  }
  if (status === 'Pending') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-800 whitespace-nowrap shrink-0">
        <Clock className="h-3.5 w-3.5 text-sky-600 shrink-0" />
        Đang chờ xác nhận
      </span>
    );
  }
  if (status === 'Conflicting') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-800 whitespace-nowrap shrink-0">
        <ShieldAlert className="h-3.5 w-3.5 text-red-600 shrink-0" />
        Có thông tin xung đột
      </span>
    );
  }
  if (status === 'Expired') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0">
        <XCircle className="h-3.5 w-3.5 text-slate-600 shrink-0" />
        Đã hết hiệu lực
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0">
      <HelpCircle className="h-3.5 w-3.5 text-slate-500 shrink-0" />
      Chưa có câu trả lời
    </span>
  );
}

export function PublishStatusBadge({ status }: { status: PublishStatus }) {
  const map: Record<PublishStatus, { label: string; cls: string }> = {
    Draft: { label: 'Bản nháp', cls: 'border-slate-200 bg-slate-50 text-slate-700' },
    'In Review': { label: 'Đang phê duyệt', cls: 'border-sky-200 bg-sky-50 text-sky-800' },
    Approved: { label: 'Đã duyệt · Chờ phát hành', cls: 'border-teal-200 bg-teal-50 text-teal-800' },
    Published: { label: 'Đang phát hành', cls: 'border-emerald-200 bg-emerald-50 text-emerald-800' },
    Superseded: { label: 'Đã thay thế', cls: 'border-slate-200 bg-slate-100 text-slate-600' },
    Retired: { label: 'Đã ngừng hiệu lực', cls: 'border-red-200 bg-red-50 text-red-700' },
  };
  const cfg = map[status];
  return (
    <span className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}

export function RequestStatusBadge({ status }: { status: RequestStatus }) {
  const map: Record<RequestStatus, { label: string; cls: string; Icon: typeof Info }> = {
    New: { label: 'Mới tạo', cls: 'border-sky-200 bg-sky-50 text-sky-800', Icon: Info },
    'In Progress': { label: 'Đang xử lý', cls: 'border-teal-200 bg-teal-50 text-teal-800', Icon: RefreshCw },
    'Waiting for Information': {
      label: 'Chờ bổ sung thông tin',
      cls: 'border-amber-200 bg-amber-50 text-amber-800',
      Icon: AlertTriangle,
    },
    'Information Provided': {
      label: 'Đã bổ sung thông tin',
      cls: 'border-sky-200 bg-sky-50 text-sky-800',
      Icon: Info,
    },
    Responded: {
      label: 'Đã phản hồi',
      cls: 'border-emerald-200 bg-emerald-50 text-emerald-800',
      Icon: CheckCircle2,
    },
    Completed: {
      label: 'Hoàn tất',
      cls: 'border-slate-200 bg-slate-100 text-slate-700',
      Icon: CheckCircle2,
    },
    Reopened: {
      label: 'Mở lại',
      cls: 'border-red-200 bg-red-50 text-red-800',
      Icon: FileWarning,
    },
  };
  const { label, cls, Icon } = map[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${cls}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" />
      {label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: RequestPriority }) {
  if (priority === 'Urgent') {
    return (
      <span className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-800 whitespace-nowrap shrink-0">
        Khẩn cấp
      </span>
    );
  }
  if (priority === 'High') {
    return (
      <span className="inline-flex items-center gap-1 rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 whitespace-nowrap shrink-0">
        Ưu tiên cao
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0">
      Thông thường
    </span>
  );
}

export function IncidentStatusBadge({ status }: { status: IncidentStatus }) {
  const map: Record<IncidentStatus, { label: string; cls: string }> = {
    Detected: { label: 'Phát hiện tự động', cls: 'border-amber-200 bg-amber-50 text-amber-800' },
    Verifying: { label: 'Đang xác minh', cls: 'border-amber-200 bg-amber-50 text-amber-800' },
    Confirmed: { label: 'Đã xác nhận sự cố', cls: 'border-red-200 bg-red-50 text-red-800' },
    'In Progress': { label: 'Đang khắc phục', cls: 'border-sky-200 bg-sky-50 text-sky-800' },
    Resolved: { label: 'Đã khắc phục', cls: 'border-emerald-200 bg-emerald-50 text-emerald-800' },
    Closed: { label: 'Đã đóng', cls: 'border-slate-200 bg-slate-100 text-slate-600' },
  };
  const cfg = map[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${cfg.cls}`}>
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      {cfg.label}
    </span>
  );
}

export function roleLabel(role: Role): string {
  const labels: Record<Role, string> = {
    CBBH: 'Cán bộ Bán hàng (CBBH)',
    CBQL: 'Cán bộ Quản lý (CBQL)',
    BDM: 'Điều phối Kênh (BDM)',
    SUPPORT_OWNER: 'Đầu mối Xử lý HO',
    FAQ_OWNER: 'Chủ sở hữu Nội dung FAQ',
    APPROVER: 'Người Phê duyệt Chính sách',
    PTKD: 'Quản trị Tri thức (PTKD)',
    ADMIN: 'Quản trị Hệ thống',
    MANAGEMENT: 'Ban Điều hành / Quản lý',
  };
  return labels[role] || role;
}

export function formatDateTime(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDate(iso?: string): string {
  if (!iso) return '—';
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

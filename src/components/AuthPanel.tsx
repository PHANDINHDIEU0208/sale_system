import { useState } from 'react';
import { Lock, ShieldCheck, UserPlus, X } from 'lucide-react';
import { apiFetch, setAuthToken } from '../lib/api';
import type { UserAccount } from '../../shared/types';

interface AuthPanelProps {
  adminClaimed: boolean;
  hasEnvAdminPasscode: boolean;
  onSuccess: (user: UserAccount) => void;
  onClose: () => void;
}

export function AuthPanel({
  adminClaimed,
  hasEnvAdminPasscode,
  onSuccess,
  onClose,
}: AuthPanelProps) {
  const showClaimTab = !adminClaimed && !hasEnvAdminPasscode;
  const [tab, setTab] = useState<'login' | 'register' | 'claim'>(showClaimTab ? 'claim' : 'login');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [businessUnit, setBusinessUnit] = useState('CN Hà Nội');
  const [channel, setChannel] = useState('Bán lẻ Miền Bắc');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (tab === 'claim') {
        const res = await apiFetch<{ token: string; user: UserAccount }>('/api/auth/claim-admin', {
          method: 'POST',
          body: JSON.stringify({ displayName, email, password }),
        });
        setAuthToken(res.token);
        onSuccess(res.user);
      } else if (tab === 'register') {
        const res = await apiFetch<{ token: string; user: UserAccount }>('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify({ displayName, email, businessUnit, channel, password }),
        });
        setAuthToken(res.token);
        onSuccess(res.user);
      } else {
        const res = await apiFetch<{ token: string; user: UserAccount }>('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });
        setAuthToken(res.token);
        onSuccess(res.user);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xác thực không thành công.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-dialog-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="auth-dialog-title" className="font-display text-lg font-semibold text-slate-900">
              Xác thực truy cập OneSupport
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Phân quyền và phạm vi dữ liệu được kiểm tra trực tiếp tại máy chủ
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-600"
            aria-label="Đóng"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 pt-4">
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
            {showClaimTab && (
              <button
                type="button"
                onClick={() => {
                  setTab('claim');
                  setError('');
                }}
                className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  tab === 'claim' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Thiết lập Admin
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setError('');
              }}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                tab === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setError('');
              }}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                tab === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Đăng ký CBBH
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          {tab === 'claim' && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>
                  Hệ thống chưa có Quản trị viên. Tạo tài khoản Quản trị viên Hệ thống đầu tiên để quản lý 8 đầu mối, phê duyệt FAQ và cấp tài khoản cho các vai trò CBQL, BDM, Đầu mối HO, PTKD.
                </span>
              </div>
            </div>
          )}

          {(tab === 'register' || tab === 'claim') && (
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Họ và tên</label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={tab === 'claim' ? 'Quản trị viên Hệ thống' : 'Nguyễn Văn A'}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">Email nội bộ</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={tab === 'claim' ? 'admin@vpbank.pilot' : 'ten@vpbank.pilot'}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

          {tab === 'register' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Đơn vị kinh doanh</label>
                <select
                  value={businessUnit}
                  onChange={(e) => setBusinessUnit(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="CN Hà Nội">CN Hà Nội</option>
                  <option value="CN TP.HCM">CN TP.HCM</option>
                  <option value="CN Đà Nẵng">CN Đà Nẵng</option>
                  <option value="CN Cần Thơ">CN Cần Thơ</option>
                  <option value="CN Hải Phòng">CN Hải Phòng</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Kênh bán hàng</label>
                <select
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                >
                  <option value="Bán lẻ Miền Bắc">Bán lẻ Miền Bắc</option>
                  <option value="Bán lẻ Miền Nam">Bán lẻ Miền Nam</option>
                  <option value="Bán lẻ Miền Trung">Bán lẻ Miền Trung</option>
                  <option value="Bán hàng Trực tiếp (DS)">Bán hàng Trực tiếp (DS)</option>
                </select>
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Mật khẩu {tab === 'claim' ? '(tối thiểu 8 ký tự)' : '(tối thiểu 6 ký tự)'}
            </label>
            <input
              type="password"
              required
              minLength={tab === 'claim' ? 8 : 6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800 disabled:opacity-60"
          >
            {tab === 'register' ? <UserPlus className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            {submitting
              ? 'Đang xác thực...'
              : tab === 'claim'
                ? 'Thiết lập & Đăng nhập Quản trị viên'
                : tab === 'register'
                  ? 'Đăng ký tài khoản ĐVKD'
                  : 'Đăng nhập'}
          </button>
        </form>
      </div>
    </div>
  );
}

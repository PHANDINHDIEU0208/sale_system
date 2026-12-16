import { useEffect, useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  ExternalLink,
  FileSpreadsheet,
  FolderOpen,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import {
  clearGoogleAccessToken,
  getGoogleAccessToken,
  googleLogout,
  googleSignIn,
  initGoogleAuth,
} from '../lib/googleAuth';
import {
  appendSheetRow,
  createPilotSpreadsheet,
  ensureSheetTab,
  getSpreadsheetMetadata,
  GoogleAuthExpiredError,
  listSpreadsheets,
  readSheetValues,
  replaceSheetValues,
  type DriveSpreadsheetFile,
  type SpreadsheetMetadata,
} from '../lib/googleSheets';
import { formatDateTime } from './StatusBadge';
import type { ProductCode, UserAccount } from '../../shared/types';

interface PendingConfirmation {
  title: string;
  description: string;
  details: string[];
  confirmLabel: string;
  danger?: boolean;
  onConfirm: () => Promise<void>;
}

export function GoogleSheetsPanel({
  currentUser,
  onRequireAppLogin,
  onGoKnowledgeAdmin,
}: {
  currentUser: UserAccount | null;
  onRequireAppLogin: () => void;
  onGoKnowledgeAdmin: () => void;
}) {
  // Google Workspace Auth state (always starts checking/needsAuth)
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [googleUser, setGoogleUser] = useState<FirebaseUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  // Live Google Drive / Sheets state (no mocked/seeded files)
  const [files, setFiles] = useState<DriveSpreadsheetFile[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [fileSearch, setFileSearch] = useState('');

  const [selectedMeta, setSelectedMeta] = useState<SpreadsheetMetadata | null>(null);
  const [loadingMeta, setLoadingMeta] = useState(false);
  const [activeTabTitle, setActiveTabTitle] = useState<string>('');
  const [sheetRows, setSheetRows] = useState<string[][]>([]);
  const [loadingRows, setLoadingRows] = useState(false);

  // Append row state
  const [appendInput, setAppendInput] = useState('');

  // Status / error banners
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState(false);

  // Mandatory explicit user confirmation modal for mutating/destructive operations
  const [pendingConfirmation, setPendingConfirmation] = useState<PendingConfirmation | null>(null);

  useEffect(() => {
    const existing = getGoogleAccessToken();
    const unsub = initGoogleAuth(
      (signedInUser, token) => {
        setGoogleUser(signedInUser);
        setAccessToken(token);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setGoogleUser(null);
        setAccessToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      },
    );
    if (existing) {
      setAccessToken(existing);
    }
    return unsub;
  }, []);

  async function handleGoogleLogin() {
    setIsSigningIn(true);
    setAuthNotice(null);
    setErrorMsg(null);
    try {
      const result = await googleSignIn();
      setGoogleUser(result.user);
      setAccessToken(result.accessToken);
      setNeedsAuth(false);
      await fetchFiles(result.accessToken, '');
    } catch (err) {
      setAuthNotice(
        err instanceof Error
          ? err.message
          : 'Không thể hoàn tất đăng nhập Google. Vui lòng cho phép cửa sổ bật lên (pop-up) và thử lại.',
      );
    } finally {
      setIsSigningIn(false);
    }
  }

  async function handleGoogleDisconnect() {
    await googleLogout();
    setGoogleUser(null);
    setAccessToken(null);
    setFiles([]);
    setSelectedMeta(null);
    setSheetRows([]);
    setActiveTabTitle('');
    setNeedsAuth(true);
    setStatusMsg(null);
    setErrorMsg(null);
  }

  function handleWorkspaceError(err: unknown) {
    if (err instanceof GoogleAuthExpiredError) {
      clearGoogleAccessToken();
      setAccessToken(null);
      setNeedsAuth(true);
      setAuthNotice(err.message);
      return;
    }
    setErrorMsg(err instanceof Error ? err.message : 'Đã xảy ra lỗi khi gọi Google Sheets API.');
  }

  async function fetchFiles(tokenOverride?: string, queryOverride?: string) {
    const tok = tokenOverride || accessToken;
    if (!tok) return;
    setLoadingFiles(true);
    setErrorMsg(null);
    try {
      const list = await listSpreadsheets(tok, queryOverride ?? fileSearch);
      setFiles(list);
    } catch (err) {
      handleWorkspaceError(err);
    } finally {
      setLoadingFiles(false);
    }
  }

  useEffect(() => {
    if (!needsAuth && accessToken) {
      fetchFiles(accessToken, '');
    }
  }, [needsAuth, accessToken]);

  async function selectSpreadsheet(spreadsheetId: string) {
    if (!accessToken) return;
    setLoadingMeta(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const meta = await getSpreadsheetMetadata(accessToken, spreadsheetId);
      setSelectedMeta(meta);
      const firstTab = meta.sheets[0]?.title || '';
      setActiveTabTitle(firstTab);
      if (firstTab) {
        await loadTabRows(spreadsheetId, firstTab);
      } else {
        setSheetRows([]);
      }
    } catch (err) {
      handleWorkspaceError(err);
    } finally {
      setLoadingMeta(false);
    }
  }

  async function loadTabRows(spreadsheetId: string, tabTitle: string) {
    if (!accessToken || !tabTitle) return;
    setLoadingRows(true);
    setErrorMsg(null);
    try {
      const rows = await readSheetValues(accessToken, spreadsheetId, tabTitle);
      setSheetRows(rows);
    } catch (err) {
      handleWorkspaceError(err);
    } finally {
      setLoadingRows(false);
    }
  }

  function requestCreatePilotSheet() {
    if (!accessToken) return;
    const sheetName = `OneSupport_Pilot_DB_${new Date().toISOString().slice(0, 10)}`;
    setPendingConfirmation({
      title: 'Tạo bảng tính Pilot OneSupport mới trên Google Drive?',
      description: `Thao tác này sẽ tạo một tệp Google Sheets mới tên "${sheetName}" trong Google Drive của bạn.`,
      details: [
        'Khởi tạo 6 trang tính chuẩn PRD: FAQ_MASTER, ROUTING_MASTER, ROUTING_RULES, SUPPORT_REQUESTS, REQUEST_HISTORY, INCIDENT_MASTER.',
      ],
      confirmLabel: 'Xác nhận tạo bảng tính',
      onConfirm: async () => {
        setBusyAction(true);
        try {
          const created = await createPilotSpreadsheet(accessToken, sheetName);
          setStatusMsg(`Đã tạo bảng tính mới "${created.title}" trên Google Drive.`);
          await fetchFiles(accessToken, fileSearch);
          await selectSpreadsheet(created.spreadsheetId);
        } finally {
          setBusyAction(false);
        }
      },
    });
  }

  async function requestSyncOneSupportToSheet() {
    if (!accessToken || !selectedMeta) return;
    if (!currentUser) {
      onRequireAppLogin();
      return;
    }

    setBusyAction(true);
    setErrorMsg(null);
    try {
      const snapshot = await apiFetch<{
        generatedAt: string;
        tables: Record<string, (string | number | boolean)[][]>;
      }>('/api/sheets/snapshot');

      const tableEntries = Object.entries(snapshot.tables);
      setPendingConfirmation({
        title: `Ghi đè dữ liệu đồng bộ vào "${selectedMeta.title}"?`,
        description:
          'Thao tác này sẽ xóa vùng dữ liệu hiện có (cột A:Z) trên các trang tính tương ứng và ghi lại toàn bộ dữ liệu OneSupport hiện hành.',
        details: tableEntries.map(
          ([tab, rows]) => `Trang tính ${tab}: ${Math.max(0, rows.length - 1)} bản ghi (+ 1 dòng tiêu đề)`,
        ),
        confirmLabel: 'Xác nhận ghi vào Google Sheets',
        danger: true,
        onConfirm: async () => {
          setBusyAction(true);
          try {
            let currentMeta = await getSpreadsheetMetadata(accessToken, selectedMeta.spreadsheetId);
            for (const [tabTitle, rows] of tableEntries) {
              await ensureSheetTab(accessToken, currentMeta.spreadsheetId, currentMeta.sheets, tabTitle);
              currentMeta = await getSpreadsheetMetadata(accessToken, currentMeta.spreadsheetId);
              await replaceSheetValues(accessToken, currentMeta.spreadsheetId, tabTitle, rows);
            }
            await apiFetch('/api/sheets/audit-sync', {
              method: 'POST',
              body: JSON.stringify({
                spreadsheetId: selectedMeta.spreadsheetId,
                action: 'SYNC_ONESUPPORT_TO_SHEETS',
                summary: `Đồng bộ ${tableEntries.length} bảng dữ liệu vào Google Sheet "${selectedMeta.title}".`,
              }),
            });
            setStatusMsg(`Đã đồng bộ thành công 6 bảng dữ liệu OneSupport vào "${selectedMeta.title}".`);
            await selectSpreadsheet(selectedMeta.spreadsheetId);
          } finally {
            setBusyAction(false);
          }
        },
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể lấy snapshot dữ liệu OneSupport.');
    } finally {
      setBusyAction(false);
    }
  }

  function requestAppendRow() {
    if (!accessToken || !selectedMeta || !activeTabTitle || !appendInput.trim()) return;
    const cols = appendInput.split('|').map((c) => c.trim());
    setPendingConfirmation({
      title: `Thêm dòng mới vào trang "${activeTabTitle}"?`,
      description: `Thao tác này sẽ ghi thêm 1 dòng mới vào cuối trang "${activeTabTitle}" trong bảng tính "${selectedMeta.title}".`,
      details: [`Nội dung các cột: ${cols.join(' | ')}`],
      confirmLabel: 'Xác nhận thêm dòng',
      onConfirm: async () => {
        setBusyAction(true);
        try {
          await appendSheetRow(accessToken, selectedMeta.spreadsheetId, activeTabTitle, cols);
          setAppendInput('');
          setStatusMsg(`Đã thêm dòng mới vào trang "${activeTabTitle}".`);
          await loadTabRows(selectedMeta.spreadsheetId, activeTabTitle);
        } finally {
          setBusyAction(false);
        }
      },
    });
  }

  async function requestImportFaqsFromActiveTab() {
    if (!selectedMeta || !activeTabTitle || sheetRows.length < 2) {
      setErrorMsg('Trang tính hiện tại cần có ít nhất 1 dòng tiêu đề và 1 dòng dữ liệu FAQ để nhập.');
      return;
    }
    if (!currentUser) {
      onRequireAppLogin();
      return;
    }

    const headers = sheetRows[0].map((h) => String(h || '').trim().toUpperCase());
    const idxQuestion = headers.findIndex((h) => h === 'QUESTION' || h === 'CAU_HOI');
    const idxAnswer = headers.findIndex((h) => h === 'ANSWER' || h === 'TRA_LOI');
    const idxProduct = headers.findIndex((h) => h === 'PRODUCT' || h === 'SAN_PHAM');
    const idxStep = headers.findIndex((h) => h === 'PROCESS_STEP' || h === 'BUOC_NGHIEP_VU');

    if (idxQuestion === -1 || idxAnswer === -1) {
      setErrorMsg('Trang tính cần có cột QUESTION và ANSWER (hoặc CAU_HOI và TRA_LOI) ở dòng 1.');
      return;
    }

    const mapped = sheetRows
      .slice(1)
      .map((row) => {
        const prod = String(row[idxProduct] || 'CC').trim() as ProductCode;
        return {
          product: ['CC', 'UPL', 'OD', 'JarvisX/IT', 'Chung ĐVKD'].includes(prod) ? prod : ('CC' as ProductCode),
          processStep: idxStep >= 0 ? String(row[idxStep] || 'Chung').trim() : 'Chung',
          question: String(row[idxQuestion] || '').trim(),
          answer: String(row[idxAnswer] || '').trim(),
        };
      })
      .filter((r) => r.question && r.answer);

    if (mapped.length === 0) {
      setErrorMsg('Không tìm thấy dòng hợp lệ có đủ Câu hỏi và Trả lời.');
      return;
    }

    setPendingConfirmation({
      title: `Nhập ${mapped.length} FAQ từ trang "${activeTabTitle}" vào OneSupport?`,
      description:
        'Các dòng hợp lệ sẽ được tạo thành bản nháp (Draft) trong Quản trị Tri thức để thực hiện quy trình phê duyệt đa cấp trước khi phát hành.',
      details: mapped.slice(0, 4).map((m) => `${m.product} · ${m.question}`),
      confirmLabel: `Nhập ${mapped.length} bản nháp FAQ`,
      onConfirm: async () => {
        setBusyAction(true);
        try {
          const res = await apiFetch<{ importedCount: number }>('/api/admin/faqs/import-commit', {
            method: 'POST',
            body: JSON.stringify({ rows: mapped }),
          });
          await apiFetch('/api/sheets/audit-sync', {
            method: 'POST',
            body: JSON.stringify({
              spreadsheetId: selectedMeta.spreadsheetId,
              action: 'IMPORT_FAQS_FROM_SHEETS',
              summary: `Nhập ${res.importedCount} bản nháp FAQ từ "${selectedMeta.title}" (${activeTabTitle}).`,
            }),
          });
          setStatusMsg(
            `Đã nhập ${res.importedCount} bản nháp FAQ từ Google Sheets vào Kho Tri thức (trạng thái Draft chờ phê duyệt).`,
          );
        } finally {
          setBusyAction(false);
        }
      },
    });
  }

  // Loading auth state
  if (isCheckingAuth) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <RefreshCw className="h-5 w-5 animate-spin text-emerald-700" />
          <span>Đang kiểm tra trạng thái kết nối Google Workspace...</span>
        </div>
      </div>
    );
  }

  // Signed-Out Gate (Zero mocked/seeded Workspace data)
  if (needsAuth) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50">
            <FileSpreadsheet className="h-6 w-6 text-emerald-700" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900">
              Kết nối Google Sheets & Google Drive cho OneSupport
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Đăng nhập bằng tài khoản Google để kết nối trực tiếp với Google Drive và Google Sheets phục vụ lưu trữ dữ liệu Pilot theo kiến trúc PRD.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 sm:grid-cols-2">
          <div>
            <p className="font-semibold text-slate-900">Dịch vụ Google Workspace sử dụng</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              <li>Google Drive (duyệt và tạo bảng tính)</li>
              <li>Google Sheets (đọc, ghi và đồng bộ dữ liệu)</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Tính năng được mở khóa</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              <li>Khởi tạo tệp Google Sheets chuẩn 6 bảng OneSupport</li>
              <li>Đồng bộ trực tiếp FAQ, 8 đầu mối, phiếu yêu cầu & sự cố</li>
              <li>Nhập danh sách FAQ từ Google Sheets vào quy trình duyệt</li>
            </ul>
          </div>
        </div>

        {authNotice && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>{authNotice}</span>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <p className="text-xs text-slate-500">
            Phiên truy cập được giữ an toàn trong bộ nhớ trình duyệt trong suốt phiên làm việc.
          </p>
          <button
            type="button"
            disabled={isSigningIn}
            onClick={handleGoogleLogin}
            className="gsi-material-button"
          >
            <div className="gsi-material-button-content-wrapper">
              <div className="gsi-material-button-icon">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                </svg>
              </div>
              <span className="gsi-material-button-contents">
                {isSigningIn ? 'Đang kết nối...' : 'Sign in with Google'}
              </span>
            </div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Connected Header */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-emerald-800">Đã kết nối Google Sheets & Drive</span>
            <span aria-hidden="true">·</span>
            <span>{googleUser?.email || googleUser?.displayName}</span>
          </div>
          <h1 className="mt-1 font-display text-xl font-bold text-slate-900">
            Cơ sở dữ liệu Pilot Google Sheets
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Chọn bảng tính từ Google Drive để xem dữ liệu thực tế, đồng bộ dữ liệu OneSupport hoặc nhập FAQ vào kho tri thức.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busyAction}
            onClick={requestCreatePilotSheet}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            Tạo Sheet Pilot OneSupport
          </button>
          <button
            type="button"
            onClick={handleGoogleDisconnect}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <LogOut className="h-3.5 w-3.5" />
            Ngắt kết nối Google
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>{statusMsg}</span>
          </div>
          {statusMsg.includes('Kho Tri thức') && (
            <button
              type="button"
              onClick={onGoKnowledgeAdmin}
              className="font-semibold text-emerald-800 underline whitespace-nowrap"
            >
              Mở Quản trị Tri thức
            </button>
          )}
        </div>
      )}

      {errorMsg && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-700" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => fetchFiles()}
            className="font-semibold text-red-900 underline whitespace-nowrap"
          >
            Thử lại
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Drive Spreadsheet List */}
        <div className="space-y-3 lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchFiles();
              }}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={fileSearch}
                  onChange={(e) => setFileSearch(e.target.value)}
                  placeholder="Tìm tên Google Sheet..."
                  className="w-full rounded-md border border-slate-300 py-1.5 pl-8 pr-2.5 text-xs text-slate-900"
                />
              </div>
              <button
                type="submit"
                className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100"
              >
                Tìm
              </button>
            </form>

            <div className="mt-4 space-y-2">
              {loadingFiles ? (
                [1, 2, 3].map((i) => (
                  <div key={i} className="h-16 animate-pulse rounded-lg border border-slate-200 bg-slate-50" />
                ))
              ) : files.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
                  <FolderOpen className="mx-auto h-7 w-7 text-slate-400" />
                  <p className="mt-2 font-medium text-slate-700">Chưa tìm thấy bảng tính Google Sheets nào</p>
                  <p className="mt-1">Bạn có thể nhấn “Tạo Sheet Pilot OneSupport” ở trên để khởi tạo mới.</p>
                </div>
              ) : (
                files.map((f) => {
                  const active = selectedMeta?.spreadsheetId === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => selectSpreadsheet(f.id)}
                      className={`w-full rounded-lg border p-3 text-left transition-colors ${
                        active
                          ? 'border-emerald-700 bg-emerald-50/50'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <p className="truncate text-xs font-semibold text-slate-900">{f.name}</p>
                      <p className="mt-1 text-[11px] text-slate-500 tabular-nums">
                        Cập nhật: {formatDateTime(f.modifiedTime)}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right: Spreadsheet Inspector & Sync Controls */}
        <div className="lg:col-span-8">
          {loadingMeta ? (
            <div className="h-80 animate-pulse rounded-xl border border-slate-200 bg-white" />
          ) : !selectedMeta ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              Chọn một bảng tính Google Sheets bên trái để xem các trang tính và đồng bộ dữ liệu OneSupport.
            </div>
          ) : (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h2 className="truncate font-display text-lg font-bold text-slate-900">{selectedMeta.title}</h2>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500 truncate">
                    ID: {selectedMeta.spreadsheetId} · {selectedMeta.sheets.length} trang tính
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={busyAction}
                    onClick={requestSyncOneSupportToSheet}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap"
                  >
                    <Database className="h-3.5 w-3.5" />
                    Đồng bộ dữ liệu OneSupport → Sheet
                  </button>
                  <a
                    href={selectedMeta.spreadsheetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Mở trên Sheets
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Dynamic Sheet Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
                  {selectedMeta.sheets.map((tab) => (
                    <button
                      key={tab.sheetId}
                      type="button"
                      onClick={() => {
                        setActiveTabTitle(tab.title);
                        loadTabRows(selectedMeta.spreadsheetId, tab.title);
                      }}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        activeTabTitle === tab.title
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.title}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => loadTabRows(selectedMeta.spreadsheetId, activeTabTitle)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Tải lại trang
                  </button>
                  <button
                    type="button"
                    disabled={busyAction || sheetRows.length < 2}
                    onClick={requestImportFaqsFromActiveTab}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Nhập FAQ từ trang này
                  </button>
                </div>
              </div>

              {/* Live Sheet Rows Table */}
              {loadingRows ? (
                <div className="h-48 animate-pulse rounded-lg border border-slate-200 bg-slate-50" />
              ) : sheetRows.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
                  Trang tính “{activeTabTitle}” hiện chưa có dữ liệu. Bạn có thể đồng bộ dữ liệu OneSupport hoặc thêm dòng mới bên dưới.
                </div>
              ) : (
                <div className="max-h-96 overflow-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-slate-700">
                      <tr>
                        {sheetRows[0].map((col, idx) => (
                          <th key={idx} className="px-3 py-2 font-mono font-semibold whitespace-nowrap">
                            {col || `Cột ${idx + 1}`}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {sheetRows.slice(1).map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70">
                          {sheetRows[0].map((_, cIdx) => (
                            <td key={cIdx} className="max-w-xs truncate px-3 py-2 text-slate-700 tabular-nums">
                              {row[cIdx] ?? ''}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Append Row Form */}
              <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row">
                <input
                  type="text"
                  value={appendInput}
                  onChange={(e) => setAppendInput(e.target.value)}
                  placeholder={`Thêm dòng vào "${activeTabTitle}" (ngăn cách các cột bằng dấu | )...`}
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
                />
                <button
                  type="button"
                  disabled={busyAction || !appendInput.trim()}
                  onClick={requestAppendRow}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100 disabled:opacity-50 whitespace-nowrap"
                >
                  Thêm dòng vào Sheet
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Explicit Confirmation Modal for All Mutating / Destructive Operations */}
      {pendingConfirmation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sheets-confirm-title"
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h3 id="sheets-confirm-title" className="font-display text-base font-bold text-slate-900">
                {pendingConfirmation.title}
              </h3>
              <button
                type="button"
                onClick={() => setPendingConfirmation(null)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                aria-label="Hủy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 px-6 py-4 text-xs text-slate-700">
              <p className="leading-relaxed">{pendingConfirmation.description}</p>
              <ul className="space-y-1 rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-800">
                {pendingConfirmation.details.map((d, idx) => (
                  <li key={idx}>• {d}</li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-200 px-6 py-4">
              <button
                type="button"
                disabled={busyAction}
                onClick={() => setPendingConfirmation(null)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                disabled={busyAction}
                onClick={async () => {
                  const action = pendingConfirmation.onConfirm;
                  setPendingConfirmation(null);
                  try {
                    await action();
                  } catch (err) {
                    handleWorkspaceError(err);
                  }
                }}
                className={`rounded-lg px-4 py-2 text-xs font-medium text-white disabled:opacity-50 ${
                  pendingConfirmation.danger
                    ? 'bg-amber-700 hover:bg-amber-800'
                    : 'bg-emerald-700 hover:bg-emerald-800'
                }`}
              >
                {pendingConfirmation.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

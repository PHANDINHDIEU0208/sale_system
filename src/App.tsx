import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Bell,
  BookOpen,
  ClipboardList,
  Compass,
  FileSpreadsheet,
  GitBranch,
  Home,
  Inbox,
  LogIn,
  LogOut,
  Menu,
  PhoneCall,
  PlusCircle,
  Search,
  Shield,
  Workflow,
  X,
} from 'lucide-react';
import { apiFetch, setAuthToken } from './lib/api';
import { AuthPanel } from './components/AuthPanel';
import { ContactsDirectoryView } from './components/ContactsDirectoryView';
import { HomeAndSearch } from './components/HomeAndSearch';
import { FaqDetailView } from './components/FaqDetailView';
import { GoogleSheetsPanel } from './components/GoogleSheetsPanel';
import { JarvisXGuideView } from './components/JarvisXGuideView';
import {
  CreateRequestView,
  GuidedSupportView,
  type RequestPrefill,
} from './components/GuidedAndCreateRequest';
import { RequestsAndHoView } from './components/RequestsAndHoView';
import {
  IncidentCenterView,
  NotificationCenterView,
} from './components/IncidentsAndNotifications';
import {
  KnowledgeAdminView,
  ManagementDashboardView,
  RoutingAndSystemAdminView,
} from './components/AdminAndDashboard';
import { roleLabel } from './components/StatusBadge';
import type { FaqRecord, NotificationRecord, ProductCode, SupportRequest, UserAccount } from '../shared/types';

type ViewId =
  | 'home'
  | 'search'
  | 'faq-detail'
  | 'jarvisx-guide'
  | 'contacts'
  | 'guided'
  | 'create-request'
  | 'requests'
  | 'incidents'
  | 'notifications'
  | 'ho-workspace'
  | 'knowledge-admin'
  | 'routing-admin'
  | 'dashboard'
  | 'sheets';

const VIEW_TITLES: Record<ViewId, string> = {
  home: 'Trang chủ & Tra cứu',
  search: 'Kết quả Tri thức',
  'faq-detail': 'Chi tiết Hướng dẫn',
  'jarvisx-guide': 'Lưu đồ & Hướng dẫn JarvisX (Sale mới)',
  contacts: 'Danh bạ Đầu mối & Thông tin Liên hệ',
  guided: 'Hỗ trợ theo Tình huống',
  'create-request': 'Tạo Yêu cầu Hỗ trợ',
  requests: 'Yêu cầu của tôi / Đơn vị',
  incidents: 'Trung tâm Sự cố',
  notifications: 'Trung tâm Thông báo',
  'ho-workspace': 'Hàng đợi Xử lý Hội sở',
  'knowledge-admin': 'Quản trị Tri thức',
  'routing-admin': 'Phân luồng & Phân quyền',
  dashboard: 'Bảng điều khiển Quản trị',
  sheets: 'Cơ sở dữ liệu Google Sheets',
};

export default function App() {
  const [view, setView] = useState<ViewId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auth State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [adminClaimed, setAdminClaimed] = useState(true);
  const [hasEnvAdminPasscode, setHasEnvAdminPasscode] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Navigation context state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchProduct, setSearchProduct] = useState('ALL');
  const [searchCategory, setSearchCategory] = useState('ALL');
  const [selectedFaqId, setSelectedFaqId] = useState<string>('FAQ-001');
  const [requestPrefill, setRequestPrefill] = useState<RequestPrefill>({});
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [proposedFaqFromReq, setProposedFaqFromReq] = useState<SupportRequest | null>(null);

  async function refreshAuthStatus() {
    try {
      const st = await apiFetch<{
        adminClaimed: boolean;
        hasEnvAdminPasscode: boolean;
        user: UserAccount | null;
      }>('/api/auth/status');
      setAdminClaimed(st.adminClaimed);
      setHasEnvAdminPasscode(st.hasEnvAdminPasscode);
      setCurrentUser(st.user);
    } catch {
      // ignore
    }
  }

  async function refreshUnreadCount(user: UserAccount | null) {
    if (!user) {
      setUnreadCount(0);
      return;
    }
    try {
      const d = await apiFetch<{ notifications: NotificationRecord[] }>('/api/notifications');
      setUnreadCount(d.notifications.filter((n) => !n.isRead).length);
    } catch {
      setUnreadCount(0);
    }
  }

  useEffect(() => {
    refreshAuthStatus();
  }, []);

  useEffect(() => {
    refreshUnreadCount(currentUser);
  }, [currentUser]);

  function navigate(nextView: ViewId) {
    setView(nextView);
    setMobileMenuOpen(false);
  }

  function handleLogout() {
    setAuthToken(null);
    setCurrentUser(null);
    setUnreadCount(0);
    if (['ho-workspace', 'knowledge-admin', 'routing-admin', 'dashboard'].includes(view)) {
      setView('home');
    }
  }

  const canSeeHo =
    currentUser && ['SUPPORT_OWNER', 'BDM', 'ADMIN', 'PTKD'].includes(currentUser.role);
  const canSeeKnowledgeAdmin =
    currentUser && ['FAQ_OWNER', 'APPROVER', 'PTKD', 'ADMIN', 'SUPPORT_OWNER'].includes(currentUser.role);
  const canSeeRoutingAdmin =
    currentUser && ['ADMIN', 'BDM', 'PTKD'].includes(currentUser.role);
  const canSeeDashboard =
    currentUser && ['MANAGEMENT', 'BDM', 'PTKD', 'ADMIN', 'CBQL'].includes(currentUser.role);

  const navItemsFrontline: { id: ViewId; label: string; Icon: typeof Home }[] = [
    { id: 'home', label: 'Trang chủ', Icon: Home },
    { id: 'search', label: 'Kho tri thức', Icon: BookOpen },
    { id: 'jarvisx-guide', label: 'Lưu đồ & HD JarvisX', Icon: Workflow },
    { id: 'contacts', label: 'Thông tin liên hệ', Icon: PhoneCall },
    { id: 'guided', label: 'Hỗ trợ tình huống', Icon: Compass },
    { id: 'create-request', label: 'Tạo yêu cầu', Icon: PlusCircle },
    { id: 'requests', label: 'Yêu cầu của tôi', Icon: ClipboardList },
    { id: 'incidents', label: 'Sự cố diện rộng', Icon: AlertTriangle },
    { id: 'notifications', label: 'Thông báo', Icon: Bell },
  ];

  const navItemsAdmin: { id: ViewId; label: string; Icon: typeof Inbox; visible: boolean }[] = [
    { id: 'ho-workspace', label: 'Xử lý Hội sở', Icon: Inbox, visible: Boolean(canSeeHo) },
    { id: 'knowledge-admin', label: 'Quản trị Tri thức', Icon: Shield, visible: Boolean(canSeeKnowledgeAdmin) },
    { id: 'routing-admin', label: 'Phân luồng & Quyền', Icon: GitBranch, visible: Boolean(canSeeRoutingAdmin) },
    { id: 'dashboard', label: 'Bảng điều khiển', Icon: BarChart3, visible: Boolean(canSeeDashboard) },
    { id: 'sheets', label: 'Google Sheets', Icon: FileSpreadsheet, visible: true },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar (248px) */}
        <aside className="hidden w-[248px] shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
          <div className="flex h-16 items-center border-b border-slate-200 px-5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 font-display text-sm font-bold text-white">
                1S
              </span>
              <span className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
                OneSupport
              </span>
            </button>
          </div>

          <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Điều hướng chính">
            <div>
              <p className="px-3 text-xs font-semibold text-slate-400">Hỗ trợ ĐVKD</p>
              <ul className="mt-2 space-y-1">
                {navItemsFrontline.map(({ id, label, Icon }) => {
                  const active = view === id || (id === 'search' && view === 'faq-detail');
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => navigate(id)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-emerald-50 text-emerald-900'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-emerald-700' : 'text-slate-400'}`} />
                          <span>{label}</span>
                        </span>
                        {id === 'notifications' && unreadCount > 0 && (
                          <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                            {unreadCount}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {navItemsAdmin.some((i) => i.visible) && (
              <div>
                <p className="px-3 text-xs font-semibold text-slate-400">Hội sở & Quản trị</p>
                <ul className="mt-2 space-y-1">
                  {navItemsAdmin
                    .filter((i) => i.visible)
                    .map(({ id, label, Icon }) => {
                      const active = view === id;
                      return (
                        <li key={id}>
                          <button
                            type="button"
                            onClick={() => navigate(id)}
                            className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-emerald-50 text-emerald-900'
                                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                            }`}
                          >
                            <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-emerald-700' : 'text-slate-400'}`} />
                            <span>{label}</span>
                          </button>
                        </li>
                      );
                    })}
                </ul>
              </div>
            )}
          </nav>

          {/* User Identity Card */}
          <div className="border-t border-slate-200 p-4">
            {currentUser ? (
              <div className="space-y-2.5">
                <div>
                  <p className="truncate text-xs font-semibold text-slate-900">{currentUser.displayName}</p>
                  <p className="truncate text-[11px] text-slate-500">
                    {roleLabel(currentUser.role)} · {currentUser.businessUnit}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Đăng xuất
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-medium text-white hover:bg-emerald-800"
              >
                <LogIn className="h-3.5 w-3.5" />
                Đăng nhập / Thiết lập
              </button>
            )}
          </div>
        </aside>

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Bar */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                aria-label="Mở menu điều hướng"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="flex min-w-0 items-center gap-2 text-sm">
                <span className="font-display font-semibold text-slate-500 lg:hidden">OneSupport</span>
                <span className="text-slate-300 lg:hidden">/</span>
                <span className="truncate font-display font-semibold text-slate-900">
                  {VIEW_TITLES[view]}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {view !== 'home' && view !== 'search' && (
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className="hidden items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:inline-flex whitespace-nowrap"
                >
                  <Search className="h-3.5 w-3.5" />
                  Tra cứu nhanh
                </button>
              )}

              <button
                type="button"
                onClick={() => navigate('notifications')}
                aria-label="Mở thông báo"
                className="relative rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded bg-emerald-700 px-1 font-mono text-[10px] font-bold text-white tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              {!currentUser ? (
                <button
                  type="button"
                  onClick={() => setShowAuthModal(true)}
                  className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
                >
                  Đăng nhập
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setRequestPrefill({});
                    navigate('create-request');
                  }}
                  className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
                >
                  Gửi yêu cầu
                </button>
              )}
            </div>
          </header>

          {/* Viewport Container */}
          <main className="mx-auto w-full min-w-0 max-w-[1160px] flex-1 px-4 py-6 lg:px-8 lg:py-8">
            {(view === 'home' || view === 'search') && (
              <HomeAndSearch
                mode={view}
                initialQuery={searchQuery}
                initialProduct={searchProduct}
                initialCategory={searchCategory}
                onNavigateSearch={(q, p, c) => {
                  setSearchQuery(q);
                  setSearchProduct(p);
                  setSearchCategory(c ?? 'ALL');
                  navigate('search');
                }}
                onOpenFaq={(faqId) => {
                  setSelectedFaqId(faqId);
                  navigate('faq-detail');
                }}
                onGoGuided={(prefillQ, prod) => {
                  setRequestPrefill({
                    title: prefillQ,
                    product: prod,
                  });
                  navigate('guided');
                }}
                onGoIncidents={() => navigate('incidents')}
                onGoContacts={() => navigate('contacts')}
                onGoJarvisGuide={() => navigate('jarvisx-guide')}
              />
            )}

            {view === 'faq-detail' && (
              <FaqDetailView
                faqId={selectedFaqId}
                currentUser={currentUser}
                onBack={() => navigate('search')}
                onOpenFaq={(faqId) => {
                  setSelectedFaqId(faqId);
                  navigate('faq-detail');
                }}
                onStillNeedHelp={(faq: FaqRecord) => {
                  setRequestPrefill({
                    product: faq.product,
                    processStep: faq.processStep,
                    errorCode: faq.errorCodes[0] || '',
                    faqId: faq.faqId,
                    ownerId: faq.defaultOwnerId,
                    title: `Cần hỗ trợ thêm về ${faq.faqId}: ${faq.question}`,
                  });
                  navigate('guided');
                }}
                onGoContacts={() => navigate('contacts')}
                onRequireLogin={() => setShowAuthModal(true)}
              />
            )}

            {view === 'contacts' && (
              <ContactsDirectoryView
                onOpenFaq={(faqId) => {
                  setSelectedFaqId(faqId);
                  navigate('faq-detail');
                }}
                onOpenKnowledgeSearch={(q, p, c) => {
                  setSearchQuery(q);
                  setSearchProduct(p || 'ALL');
                  setSearchCategory(c || 'ALL');
                  navigate('search');
                }}
                onGoGuided={(prefill) => {
                  setRequestPrefill(prefill);
                  navigate('guided');
                }}
                onGoJarvisGuide={() => navigate('jarvisx-guide')}
              />
            )}

            {view === 'jarvisx-guide' && (
              <JarvisXGuideView
                onOpenKnowledgeSearch={(q, p, c) => {
                  setSearchQuery(q);
                  setSearchProduct(p || 'ALL');
                  setSearchCategory(c || 'ALL');
                  navigate('search');
                }}
                onGoContacts={() => navigate('contacts')}
                onGoGuided={(prefill) => {
                  setRequestPrefill(prefill);
                  navigate('guided');
                }}
              />
            )}

            {view === 'guided' && (
              <GuidedSupportView
                prefill={requestPrefill}
                onGoContacts={() => navigate('contacts')}
                onProceedCreateRequest={(next) => {
                  setRequestPrefill(next);
                  navigate('create-request');
                }}
              />
            )}

            {view === 'create-request' && (
              <CreateRequestView
                prefill={requestPrefill}
                currentUser={currentUser}
                onRequireLogin={() => setShowAuthModal(true)}
                onCreated={(reqId) => {
                  setSelectedRequestId(reqId);
                  navigate('requests');
                }}
              />
            )}

            {(view === 'requests' || view === 'ho-workspace') && (
              <RequestsAndHoView
                mode={view === 'ho-workspace' ? 'ho' : 'requests'}
                currentUser={currentUser}
                selectedRequestId={selectedRequestId}
                onSelectRequest={setSelectedRequestId}
                onOpenFaq={(faqId) => {
                  setSelectedFaqId(faqId);
                  navigate('faq-detail');
                }}
                onGoCreate={() => {
                  setRequestPrefill({});
                  navigate('guided');
                }}
                onProposeFaqFromRequest={(req) => {
                  setProposedFaqFromReq(req);
                  navigate('knowledge-admin');
                }}
                onRequireLogin={() => setShowAuthModal(true)}
              />
            )}

            {view === 'incidents' && (
              <IncidentCenterView
                currentUser={currentUser}
                onRequireLogin={() => setShowAuthModal(true)}
                onCreateLinkedRequest={(prefill) => {
                  setRequestPrefill(prefill);
                  navigate('create-request');
                }}
              />
            )}

            {view === 'notifications' && (
              <NotificationCenterView
                currentUser={currentUser}
                onRequireLogin={() => setShowAuthModal(true)}
                onReadChange={() => refreshUnreadCount(currentUser)}
                onNavigateRecord={(targetView, recordId) => {
                  if (targetView === 'requests' || targetView === 'ho-workspace') {
                    setSelectedRequestId(recordId);
                    navigate(targetView as ViewId);
                  } else if (targetView === 'faq-detail') {
                    setSelectedFaqId(recordId);
                    navigate('faq-detail');
                  } else {
                    navigate(targetView as ViewId);
                  }
                }}
              />
            )}

            {view === 'knowledge-admin' && (
              <KnowledgeAdminView
                currentUser={currentUser}
                proposedFromRequest={proposedFaqFromReq}
                onClearProposal={() => setProposedFaqFromReq(null)}
                onRequireLogin={() => setShowAuthModal(true)}
                onOpenFaq={(faqId) => {
                  setSelectedFaqId(faqId);
                  navigate('faq-detail');
                }}
              />
            )}

            {view === 'routing-admin' && (
              <RoutingAndSystemAdminView
                currentUser={currentUser}
                onRequireLogin={() => setShowAuthModal(true)}
              />
            )}

            {view === 'dashboard' && (
              <ManagementDashboardView
                currentUser={currentUser}
                onRequireLogin={() => setShowAuthModal(true)}
              />
            )}

            {view === 'sheets' && (
              <GoogleSheetsPanel
                currentUser={currentUser}
                onRequireAppLogin={() => setShowAuthModal(true)}
                onGoKnowledgeAdmin={() => navigate('knowledge-admin')}
              />
            )}
          </main>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative z-10 flex w-72 flex-col bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
              <span className="font-display text-base font-bold text-slate-900">OneSupport</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-4 overflow-y-auto p-4">
              {navItemsFrontline.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate(id)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  <Icon className="h-4 w-4 text-slate-500" />
                  <span>{label}</span>
                </button>
              ))}
              {navItemsAdmin
                .filter((i) => i.visible)
                .map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigate(id)}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
                  >
                    <Icon className="h-4 w-4 text-slate-500" />
                    <span>{label}</span>
                  </button>
                ))}
            </nav>
            <div className="border-t border-slate-200 p-4">
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700"
                >
                  <LogOut className="h-4 w-4" />
                  Đăng xuất ({currentUser.displayName})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowAuthModal(true);
                  }}
                  className="w-full rounded-lg bg-emerald-700 px-3 py-2 text-xs font-medium text-white"
                >
                  Đăng nhập / Thiết lập
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthPanel
          adminClaimed={adminClaimed}
          hasEnvAdminPasscode={hasEnvAdminPasscode}
          onSuccess={(user) => {
            setCurrentUser(user);
            setAdminClaimed(true);
            setShowAuthModal(false);
          }}
          onClose={() => setShowAuthModal(false)}
        />
      )}
    </div>
  );
}

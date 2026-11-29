import {useCallback, useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Database,
  ExternalLink,
  Image as ImageIcon,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  Share2,
  Sliders,
  X,
} from 'lucide-react';
import {useSiteData} from '../../context/SiteDataContext';
import {PagodaLogo} from '../../components/PagodaLogo';
import {ThemeToggle} from '../../components/ThemeToggle';
import {AdminAccessGate} from './AdminAccessGate';
import {AdminOverviewTab} from './AdminOverviewTab';
import {AdminEventsTab} from './AdminEventsTab';
import {AdminGalleryTab} from './AdminGalleryTab';
import {AdminTempleInfoTab} from './AdminTempleInfoTab';
import {AdminContactSocialTab} from './AdminContactSocialTab';
import {AdminSettingsTab} from './AdminSettingsTab';
import {AdminDataTab} from './AdminDataTab';

export type AdminSectionId =
  | 'overview'
  | 'events'
  | 'gallery'
  | 'temple'
  | 'social'
  | 'settings'
  | 'data';

const DEMO_SESSION_KEY = 'hai-duc-admin-demo-session';

const NAV_ITEMS: Array<{
  id: AdminSectionId;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  {id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard},
  {id: 'events', label: 'Events & Calendar', icon: Calendar},
  {id: 'gallery', label: 'Gallery & Albums', icon: ImageIcon},
  {id: 'temple', label: 'Temple Information', icon: Landmark},
  {id: 'social', label: 'Contact & Social', icon: Share2},
  {id: 'settings', label: 'Appearance & Settings', icon: Sliders},
  {id: 'data', label: 'Import, Export & Reset', icon: Database},
];

export function AdminPage() {
  const {storageWarning, storageMode} = useSiteData();

  const [sessionActive, setSessionActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(DEMO_SESSION_KEY) === 'active';
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState<AdminSectionId>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<{message: string; tone: 'success' | 'error'} | null>(null);

  useEffect(() => {
    document.title = 'Admin Panel (Local Demo) — Hai Duc Buddhist Pagoda';
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleNotify = useCallback((message: string, tone: 'success' | 'error' = 'success') => {
    setToast({message, tone});
  }, []);

  const handleEnterDemo = () => {
    try {
      window.sessionStorage.setItem(DEMO_SESSION_KEY, 'active');
    } catch {
      // Non-fatal
    }
    setSessionActive(true);
  };

  const handleExitDemo = () => {
    try {
      window.sessionStorage.removeItem(DEMO_SESSION_KEY);
    } catch {
      // Non-fatal
    }
    setSessionActive(false);
  };

  const handleSelectTab = (tab: AdminSectionId) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  if (!sessionActive) {
    return <AdminAccessGate onEnterDemo={handleEnterDemo} />;
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
        <div className="px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden inline-flex items-center justify-center min-h-[36px] min-w-[36px] sm:min-h-[40px] sm:min-w-[40px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <PagodaLogo showWordmark={false} />
              <div className="min-w-0">
                <p className="font-serif text-base sm:text-lg font-medium text-[var(--text-primary)] truncate leading-tight">
                  Admin Panel
                </p>
                <p className="text-[11px] text-[var(--accent-gold)] truncate">
                  Local Browser Demo ({storageMode === 'indexeddb' ? 'IndexedDB' : 'Memory'})
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <ThemeToggle />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 min-h-[36px] sm:min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
            >
              <span className="hidden sm:inline">View Public Site</span>
              <span className="sm:hidden">Public</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleExitDemo}
              title="Exit Admin Demo"
              className="inline-flex items-center gap-1.5 min-h-[36px] sm:min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Exit Demo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Storage Fallback Warning */}
      {storageWarning && (
        <div
          role="status"
          className="border-b border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-4 py-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{storageWarning}</span>
        </div>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:bottom-5 sm:left-auto sm:right-5 z-50 sm:max-w-md rounded-sm border shadow-lg px-4 py-3 flex items-start gap-2.5 text-sm transition-all bg-[var(--bg-surface)] border-[var(--border-strong)]"
        >
          {toast.tone === 'error' ? (
            <AlertCircle className="w-4 h-4 mt-0.5 text-red-600 dark:text-red-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 mt-0.5 text-[var(--accent-gold)] shrink-0" />
          )}
          <span className="text-[var(--text-primary)]">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Layout: Sidebar + Content */}
      <div className="flex-1 flex">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Admin sections"
          className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
        >
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 text-[11px] leading-relaxed text-[var(--text-tertiary)] space-y-1">
            <p className="font-semibold text-[var(--text-secondary)]">Browser-Only Prototype</p>
            <p>
              Edits persist in this browser only. No server, database, or external CMS is connected.
            </p>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
            <div
              className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] p-4 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                  <span className="font-serif text-lg font-medium text-[var(--text-primary)]">
                    Admin Sections
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close admin menu"
                    className="p-2 rounded-md border border-[var(--border-subtle)] text-[var(--text-primary)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectTab(item.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm font-medium cursor-pointer ${
                          active
                            ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
              <p className="text-[11px] text-[var(--text-tertiary)] pt-4 border-t border-[var(--border-subtle)]">
                Browser-local demonstration mode. Changes stay in this browser only.
              </p>
            </div>
          </div>
        )}

        {/* Active Section Workspace */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10">
          <div className="mx-auto max-w-5xl">
            {activeTab === 'overview' && <AdminOverviewTab onNavigateTab={handleSelectTab} />}
            {activeTab === 'events' && <AdminEventsTab onNotify={handleNotify} />}
            {activeTab === 'gallery' && <AdminGalleryTab onNotify={handleNotify} />}
            {activeTab === 'temple' && <AdminTempleInfoTab onNotify={handleNotify} />}
            {activeTab === 'social' && <AdminContactSocialTab onNotify={handleNotify} />}
            {activeTab === 'settings' && <AdminSettingsTab onNotify={handleNotify} />}
            {activeTab === 'data' && <AdminDataTab onNotify={handleNotify} />}
          </div>
        </main>
      </div>
    </div>
  );
}

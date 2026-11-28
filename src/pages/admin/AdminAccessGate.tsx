import {Link} from 'react-router-dom';
import {ArrowLeft, ArrowRight, Database, ShieldAlert} from 'lucide-react';
import {PagodaLogo} from '../../components/PagodaLogo';
import {ThemeToggle} from '../../components/ThemeToggle';
import {useSiteData} from '../../context/SiteDataContext';

interface AdminAccessGateProps {
  onEnterDemo: () => void;
}

export function AdminAccessGate({onEnterDemo}: AdminAccessGateProps) {
  const {templeInfo} = useSiteData();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="focus-visible:outline-none">
            <PagodaLogo />
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Public Website</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-xl surface-card rounded-sm p-6 sm:p-10 space-y-6">
          <div className="space-y-2.5">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              Client Demonstration Mode
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
              {templeInfo.shortName} Admin Panel
            </h1>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              This local demonstration workspace lets temple reviewers test event scheduling,
              calendar updates, photo gallery uploads, temple information, social links, and theme
              settings directly in the browser.
            </p>
          </div>

          <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-3 text-xs sm:text-sm text-[var(--text-secondary)]">
            <div className="flex items-start gap-3">
              <Database
                className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-gold)]"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-[var(--text-primary)]">
                  Browser-Local Storage Only (IndexedDB + localStorage)
                </p>
                <p className="mt-0.5 leading-relaxed">
                  All edits and uploaded photographs are stored only in this browser on this device.
                  Changes immediately update the public pages in this browser, but do not sync to
                  other devices or publish to other visitors.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[var(--border-subtle)]">
              <ShieldAlert
                className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-gold)]"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-[var(--text-primary)]">
                  Not Production Authentication
                </p>
                <p className="mt-0.5 leading-relaxed">
                  This access screen is a demonstration boundary only — no fake client-side password
                  is used. A production launch requires server-side authentication, a database, and
                  cloud image storage.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onEnterDemo}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors cursor-pointer"
            >
              <span>Enter Demo Admin Panel</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to Website</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

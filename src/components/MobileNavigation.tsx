import React, {useEffect, useRef} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {Phone, X} from 'lucide-react';
import {PRIMARY_NAV_LINKS, SECONDARY_NAV_LINKS} from '../data/siteConfig';
import {useSiteData} from '../context/SiteDataContext';
import {PagodaLogo} from './PagodaLogo';
import {ThemeToggle} from './ThemeToggle';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusTo?: React.RefObject<HTMLButtonElement | null>;
}

export function MobileNavigation({isOpen, onClose, returnFocusTo}: MobileNavigationProps) {
  const location = useLocation();
  const {templeInfo} = useSiteData();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      returnFocusTo?.current?.focus();
    };
  }, [isOpen, onClose, returnFocusTo]);

  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  if (!isOpen) return null;

  const allLinks = [
    {label: 'Home', to: '/'},
    ...PRIMARY_NAV_LINKS,
    ...SECONDARY_NAV_LINKS,
  ];

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-[var(--bg-page)] border-l border-[var(--border-subtle)] shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)]">
          <Link to="/" onClick={onClose} className="focus-visible:outline-none">
            <PagodaLogo showWordmark={false} />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 px-5 py-6" aria-label="Mobile primary navigation">
          <ul className="space-y-1">
            {allLinks.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname === item.to ||
                    location.pathname.startsWith(`${item.to}/`);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={onClose}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between px-3 py-3 text-base rounded-md transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-semibold'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 pt-6 border-t border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-[var(--text-secondary)]">Appearance</span>
              <ThemeToggle showLabel />
            </div>

            <Link
              to="/visit"
              onClick={onClose}
              className="flex items-center justify-center w-full min-h-[44px] px-4 py-2.5 rounded-md bg-[var(--accent-gold)] text-[#FFFFFF] text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
            >
              Plan Your Visit
            </Link>

            <a
              href={templeInfo.phoneHref}
              className="flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
            >
              <Phone className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
              <span>Call {templeInfo.phoneDisplay}</span>
            </a>
          </div>
        </nav>

        <div className="px-5 py-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <div className="min-w-0">
            <p className="font-medium text-[var(--text-primary)] truncate">{templeInfo.name}</p>
            <p className="mt-0.5 truncate">
              {templeInfo.address.street}, {templeInfo.address.city}, {templeInfo.address.provinceCode}
            </p>
          </div>
          <Link
            to="/admin"
            onClick={onClose}
            aria-label="Admin Panel"
            title="Admin Panel"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors shrink-0"
          >
            A
          </Link>
        </div>
      </div>
    </div>
  );
}

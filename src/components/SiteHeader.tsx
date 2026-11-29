import {useCallback, useEffect, useRef, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {Menu} from 'lucide-react';
import {PRIMARY_NAV_LINKS} from '../data/siteConfig';
import {PagodaLogo} from './PagodaLogo';
import {ThemeToggle} from './ThemeToggle';
import {MobileNavigation} from './MobileNavigation';
import {SocialLocationLinks} from './SocialLocationLinks';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);
  const isVisitActive =
    location.pathname === '/visit' || location.pathname.startsWith('/visit/');
  const isAdminActive =
    location.pathname === '/admin' || location.pathname.startsWith('/admin/');

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
          scrolled
            ? 'border-[var(--border-subtle)] shadow-[var(--shadow-soft)] backdrop-blur-md'
            : 'border-transparent'
        }`}
        style={{backgroundColor: 'var(--header-bg)'}}
      >
        <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-2 sm:gap-3 lg:gap-5 xl:gap-8 px-3 sm:px-6 lg:px-8 h-[64px] sm:h-[68px]">
          <Link
            to="/"
            aria-label="Hai Duc Buddhist Pagoda — Return to homepage"
            className="focus-visible:outline-none min-w-0 flex-1 sm:flex-initial"
          >
            <PagodaLogo />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {PRIMARY_NAV_LINKS.map((item) => {
              const isActive =
                location.pathname === item.to ||
                location.pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[var(--accent-gold)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[var(--accent-gold)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <SocialLocationLinks
              variant="icons"
              placement="header"
              includePhone
              className="hidden xl:flex"
            />

            <ThemeToggle />

            <Link
              to="/admin"
              aria-label="Admin Panel"
              aria-current={isAdminActive ? 'page' : undefined}
              title="Admin Panel"
              className={`inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-md border text-xs font-semibold transition-colors duration-200 shrink-0 ${
                isAdminActive
                  ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]'
              }`}
            >
              A
            </Link>

            <Link
              to="/visit"
              aria-current={isVisitActive ? 'page' : undefined}
              className="hidden md:inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-[#FFFFFF] text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Plan Your Visit
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center min-h-[36px] min-w-[36px] sm:min-h-[40px] sm:min-w-[40px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={closeMenu}
        returnFocusTo={menuButtonRef}
      />
    </>
  );
}

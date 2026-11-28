import {useCallback, useEffect, useRef, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {LayoutDashboard, Menu} from 'lucide-react';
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
        className={`sticky top-0 z-40 transition-all duration-200 border-b ${
          scrolled
            ? 'border-[var(--border-subtle)] shadow-[var(--shadow-soft)] backdrop-blur-md'
            : 'border-transparent'
        }`}
        style={{backgroundColor: 'var(--header-bg)'}}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3 lg:gap-5 xl:gap-8 px-4 sm:px-6 lg:px-8 h-[68px]">
          <Link
            to="/"
            aria-label="Hai Duc Buddhist Pagoda — Return to homepage"
            className="focus-visible:outline-none shrink-0"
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

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <SocialLocationLinks
              variant="icons"
              placement="header"
              includePhone
              className="hidden xl:flex"
            />

            <ThemeToggle />

            <Link
              to="/admin"
              aria-current={isAdminActive ? 'page' : undefined}
              title="Open Admin Portal (Client Demonstration)"
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 sm:px-3.5 py-2 rounded-md border border-[#1B5C61] bg-[#1F656A] text-[#FFFFFF] text-xs sm:text-sm font-medium hover:bg-[#174F53] hover:border-[#144549] dark:border-[#4BA3AA]/55 dark:bg-[#23747A] dark:text-[#F6FBFB] dark:hover:bg-[#2C8A91] dark:hover:border-[#6AC4CB]/70 transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Admin Portal</span>
              <span className="sm:hidden">Admin</span>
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
              className="lg:hidden inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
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

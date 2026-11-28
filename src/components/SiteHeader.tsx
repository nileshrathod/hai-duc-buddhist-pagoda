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
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 lg:gap-8 px-4 sm:px-6 lg:px-8 h-[68px]">
          <Link
            to="/"
            aria-label="Hai Duc Buddhist Pagoda — Return to homepage"
            className="focus-visible:outline-none"
          >
            <PagodaLogo />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7"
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
              to="/visit"
              aria-current={isVisitActive ? 'page' : undefined}
              className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-[#FFFFFF] text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors duration-200 whitespace-nowrap shrink-0"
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

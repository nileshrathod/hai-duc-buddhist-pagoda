import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, ArrowUp, ChevronRight, Megaphone} from 'lucide-react';
import {SiteHeader} from './SiteHeader';
import {SiteFooter} from './SiteFooter';
import {usePageMeta} from '../hooks/usePageMeta';
import {useSiteData} from '../context/SiteDataContext';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageLayoutProps {
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  children: React.ReactNode;
}

export function PageLayout({title, description, breadcrumbs, children}: PageLayoutProps) {
  usePageMeta({title, description});
  const {websiteSettings} = useSiteData();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const showAnnouncement =
    websiteSettings.announcementEnabled && websiteSettings.announcementText.trim().length > 0;

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--accent-gold)] focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {showAnnouncement && (
        <div
          role="region"
          aria-label="Temple announcement"
          className="border-b border-[var(--accent-gold)]/30 bg-[var(--accent-gold-soft)] text-[var(--text-primary)]"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-center">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-gold)]">
              <Megaphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{websiteSettings.announcementTitle || 'Announcement'}:</span>
            </span>
            <span className="text-[var(--text-primary)]">{websiteSettings.announcementText}</span>
            {websiteSettings.announcementLinkLabel && websiteSettings.announcementLinkTo && (
              <Link
                to={websiteSettings.announcementLinkTo}
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-gold)] underline hover:text-[var(--accent-gold-hover)]"
              >
                <span>{websiteSettings.announcementLinkLabel}</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      )}

      <SiteHeader />

      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)]"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-3">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <li>
                <Link to="/" className="hover:text-[var(--accent-gold)] transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-tertiary)]" aria-hidden="true" />
                    {crumb.to && !isLast ? (
                      <Link
                        to={crumb.to}
                        className="hover:text-[var(--accent-gold)] transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? 'page' : undefined}
                        className="font-medium text-[var(--text-primary)]"
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>
      )}

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>

      <SiteFooter />

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-soft)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-all duration-200 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

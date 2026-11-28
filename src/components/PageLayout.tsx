import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUp, ChevronRight} from 'lucide-react';
import {SiteHeader} from './SiteHeader';
import {SiteFooter} from './SiteFooter';
import {usePageMeta} from '../hooks/usePageMeta';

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

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--accent-gold)] focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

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

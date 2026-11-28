import {Link} from 'react-router-dom';
import {ArrowLeft} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';

export function NotFoundPage() {
  return (
    <PageLayout
      title="Page Not Found"
      description="The page you requested could not be found on the Hai Duc Buddhist Pagoda website."
    >
      <section className="py-24 lg:py-32 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-xl px-4 sm:px-6 text-center space-y-6">
          <p className="text-xs tracking-[0.18em] uppercase font-medium text-[var(--accent-gold)] tabular-nums">
            404 · Path Not Found
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[var(--text-primary)]">
            This Page Could Not Be Found
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            The link you followed may have moved or is unavailable. Return to the sanctuary home
            page or explore Buddhist teachings and visiting information below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/visit"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
            >
              Visit Us
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
            >
              Gallery
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

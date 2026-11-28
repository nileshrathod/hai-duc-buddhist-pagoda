import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {HOMEPAGE_PHILOSOPHY_HIGHLIGHTS} from '../data/buddhismContent';

export function PhilosophySection() {
  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
            Buddhism &amp; Philosophy
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[var(--text-primary)]">
            Foundations of the Buddhist Path
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
            Buddhist teachings invite thoughtful reflection rather than dogma. Across diverse
            traditions around the world, these core insights illuminate how clarity, kindness, and
            ethical awareness gently transform everyday experience.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {HOMEPAGE_PHILOSOPHY_HIGHLIGHTS.map((item, idx) => (
            <article
              key={item.id}
              className="pt-6 border-t border-[var(--border-subtle)] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-medium tracking-wider text-[var(--accent-gold)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
              <div>
                <Link
                  to={`/buddhism#${item.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors"
                >
                  <span>Read chapter</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-secondary)] max-w-xl">
            Explore our ten-part introduction to Buddhist philosophy, Mahayana heritage, and
            mindful living.
          </p>
          <Link
            to="/buddhism"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
          >
            <span>Discover Buddhist Teachings</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

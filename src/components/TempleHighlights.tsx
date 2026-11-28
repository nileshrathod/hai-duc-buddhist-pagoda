import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {TEMPLE_HIGHLIGHTS_HOME} from '../data/traditionsData';
import {ResilientImage} from './ResilientImage';

export function TempleHighlights() {
  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-page)]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              Temple &amp; Traditions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[var(--text-primary)]">
              Living Expressions of Vietnamese Buddhist Heritage
            </h2>
          </div>
          <Link
            to="/traditions"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)] transition-colors whitespace-nowrap"
          >
            <span>Explore Temple Traditions</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TEMPLE_HIGHLIGHTS_HOME.map((item) => (
            <article
              key={item.id}
              className="surface-card rounded-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-elevated)]">
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs text-[var(--accent-gold)] font-medium">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
                <p className="text-xs text-[var(--text-tertiary)] pt-3 border-t border-[var(--border-subtle)]">
                  {item.statusNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

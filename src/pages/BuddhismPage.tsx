import {useEffect, useMemo, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {ArrowRight, Search, X} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {PageBanner} from '../components/PageBanner';
import {ResilientImage} from '../components/ResilientImage';
import {BUDDHISM_CHAPTERS} from '../data/buddhismContent';
import {TEMPLE_IMAGES} from '../data/siteConfig';

export function BuddhismPage() {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState<string>(BUDDHISM_CHAPTERS[0].id);
  const [readProgress, setReadProgress] = useState(0);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BUDDHISM_CHAPTERS;
    return BUDDHISM_CHAPTERS.filter((ch) => {
      const hay = [
        ch.title,
        ch.subtitle,
        ch.summary,
        ...ch.paragraphs,
        ...(ch.keyPoints?.map((k) => `${k.label} ${k.detail}`) ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery]);

  useEffect(() => {
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.replace('#', ''));
      const el = document.getElementById(targetId);
      if (el) {
        const timer = window.setTimeout(() => {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
          setActiveId(targetId);
        }, 80);
        return () => window.clearTimeout(timer);
      }
    }
  }, [location.hash, filteredChapters.length]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setReadProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);

      for (let i = filteredChapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(filteredChapters[i].id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveId(filteredChapters[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [filteredChapters]);

  const chapterMap = useMemo(() => {
    const map: Record<string, (typeof BUDDHISM_CHAPTERS)[number]> = {};
    BUDDHISM_CHAPTERS.forEach((ch) => {
      map[ch.id] = ch;
    });
    return map;
  }, []);

  return (
    <PageLayout
      title="Buddhism & Philosophy"
      description="An accessible ten-chapter introduction to Buddhist philosophy — the life of Gautama Buddha, Four Noble Truths, Noble Eightfold Path, compassion, meditation, and Mahayana Buddhism."
      breadcrumbs={[{label: 'Buddhism & Philosophy'}]}
    >
      {/* Thin reading depth bar */}
      <div
        aria-hidden="true"
        className="sticky top-[68px] z-30 h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full bg-[var(--accent-gold)] transition-[width] duration-150"
          style={{width: `${readProgress}%`}}
        />
      </div>

      <PageBanner
        eyebrow="Dharma Study & Philosophy"
        title="Buddhism & Philosophy"
        subtitle="An accessible introduction to Buddhist wisdom, compassion, mindfulness, and ethical living — written for newcomers and lifelong students alike."
        imageUrl={TEMPLE_IMAGES.goldenBuddhaAltar}
        imageAlt="Illustrative golden Buddha sanctuary statue illuminated by soft daylight"
      />

      <section className="py-14 lg:py-20 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Table of Contents & Search */}
            <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 space-y-6">
              <div className="surface-card rounded-sm p-5 space-y-4">
                <div>
                  <label
                    htmlFor="dharma-search"
                    className="block text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)] mb-2"
                  >
                    Search Teachings
                  </label>
                  <div className="relative">
                    <Search
                      className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                      aria-hidden="true"
                    />
                    <input
                      id="dharma-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g., Eightfold Path, karma…"
                      className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] pl-9 pr-8 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-gold)]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <nav aria-label="Buddhism chapters">
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)] mb-2.5">
                    Chapters ({filteredChapters.length})
                  </p>
                  <ol className="space-y-1">
                    {filteredChapters.map((ch) => {
                      const isActive = activeId === ch.id;
                      return (
                        <li key={ch.id}>
                          <Link
                            to={`/buddhism#${ch.id}`}
                            onClick={() => setActiveId(ch.id)}
                            className={`flex items-baseline gap-2.5 px-2.5 py-2 rounded-sm text-sm transition-colors ${
                              isActive
                                ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-medium'
                                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                            }`}
                          >
                            <span className="text-[11px] tabular-nums opacity-75 shrink-0">
                              {ch.number}
                            </span>
                            <span className="leading-snug">{ch.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              </div>

              <div className="surface-elevated rounded-sm p-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                <p className="font-medium text-[var(--text-primary)] mb-1">
                  A Note on Buddhist Diversity
                </p>
                <p>
                  Buddhism encompasses diverse historical traditions across Asia and the world. The
                  overview here offers general, introductory explanations rather than a single
                  universal interpretation.
                </p>
              </div>
            </aside>

            {/* Long-form Editorial Chapters */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-16">
              {filteredChapters.length === 0 ? (
                <div className="surface-card rounded-sm p-10 text-center space-y-3">
                  <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                    No matching chapters found
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    No teachings matched &ldquo;{searchQuery}&rdquo;. Try another keyword or view
                    all ten chapters.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
                  >
                    Show All Chapters
                  </button>
                </div>
              ) : (
                filteredChapters.map((chapter) => (
                  <article
                    key={chapter.id}
                    id={chapter.id}
                    className="scroll-mt-28 pb-14 border-b border-[var(--border-subtle)] last:border-b-0 space-y-6"
                  >
                    <header className="space-y-2.5">
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--accent-gold)] tabular-nums">
                        Chapter {chapter.number}
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.15] text-[var(--text-primary)]">
                        {chapter.title}
                      </h2>
                      <p className="text-base sm:text-lg font-serif italic text-[var(--text-secondary)]">
                        {chapter.subtitle}
                      </p>
                    </header>

                    <p className="text-base sm:text-[17px] leading-[1.8] text-[var(--text-primary)] max-w-prose">
                      {chapter.summary}
                    </p>

                    <div className="space-y-4 text-[15px] sm:text-base leading-[1.85] text-[var(--text-secondary)] max-w-prose">
                      {chapter.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>

                    {chapter.keyPoints && chapter.keyPoints.length > 0 && (
                      <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl">
                        {chapter.keyPoints.map((kp) => (
                          <div
                            key={kp.label}
                            className="surface-card rounded-sm p-5 space-y-2"
                          >
                            <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                              {kp.label}
                            </h3>
                            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                              {kp.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {chapter.reflectionNote && (
                      <div className="max-w-prose py-5 my-4 border-y border-[var(--border-subtle)]">
                        <p className="font-serif text-xl italic leading-relaxed text-[var(--text-primary)]">
                          {chapter.reflectionNote}
                        </p>
                      </div>
                    )}

                    {chapter.imageUrl && (
                      <figure className="max-w-3xl overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                        <div className="aspect-[16/10] overflow-hidden">
                          <ResilientImage
                            src={chapter.imageUrl}
                            alt={chapter.imageCaption || chapter.title}
                            fallbackTitle={chapter.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {chapter.imageCaption && (
                          <figcaption className="px-4 py-3 text-xs font-serif italic text-[var(--text-tertiary)] border-t border-[var(--border-subtle)]">
                            {chapter.imageCaption}
                          </figcaption>
                        )}
                      </figure>
                    )}

                    {chapter.relatedIds.length > 0 && (
                      <div className="pt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-tertiary)]">
                        <span className="font-medium text-[var(--text-secondary)]">
                          Related chapters:
                        </span>
                        {chapter.relatedIds.map((relId) => {
                          const rel = chapterMap[relId];
                          if (!rel) return null;
                          return (
                            <Link
                              key={relId}
                              to={`/buddhism#${relId}`}
                              onClick={() => {
                                setSearchQuery('');
                                setActiveId(relId);
                              }}
                              className="inline-flex items-center gap-1 text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)] hover:underline"
                            >
                              <span>{rel.title}</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </article>
                ))
              )}

              <div className="surface-card rounded-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                    Continue to Temple &amp; Traditions
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Learn how Buddhist teachings are expressed in temple spaces, ceremonies, and
                    respectful visiting practices.
                  </p>
                </div>
                <Link
                  to="/traditions"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Traditions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

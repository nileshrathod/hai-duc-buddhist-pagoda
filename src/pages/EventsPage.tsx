import {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {Calendar, Clock, Info, MapPin, Search, X} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {PageBanner} from '../components/PageBanner';
import {ResilientImage} from '../components/ResilientImage';
import {EVENT_CATEGORIES, EventCategory, SAMPLE_EVENTS} from '../data/eventsData';
import {TEMPLE_IMAGES, VERIFIED_TEMPLE_INFO} from '../data/siteConfig';

export function EventsPage() {
  const [timeframe, setTimeframe] = useState<'upcoming' | 'past'>('upcoming');
  const [category, setCategory] = useState<EventCategory>('All');
  const [query, setQuery] = useState('');

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_EVENTS.filter((evt) => {
      if (evt.timeframe !== timeframe) return false;
      if (category !== 'All' && evt.category !== category) return false;
      if (!q) return true;
      return `${evt.title} ${evt.category} ${evt.summary} ${evt.dateDisplay} ${evt.venue}`
        .toLowerCase()
        .includes(q);
    });
  }, [timeframe, category, query]);

  return (
    <PageLayout
      title="Events & Ceremonies"
      description="Explore upcoming and past sample Buddhist festivals, meditation gatherings, and community events at Hai Duc Buddhist Pagoda in Regina, Saskatchewan."
      breadcrumbs={[{label: 'Events & Ceremonies'}]}
    >
      <PageBanner
        eyebrow="Gatherings & Lunar Observances"
        title="Events & Ceremonies"
        subtitle="Browse seasonal Buddhist festivals, quiet meditation sessions, and community gatherings. Select any event to view full details, save to your calendar, or preview registration."
        imageUrl={TEMPLE_IMAGES.lanternFestival}
        imageAlt="Illustrative evening pagoda courtyard illuminated with warm lotus lanterns"
      />

      <section className="py-12 lg:py-16 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Transparent Demonstration Notice */}
          <div className="surface-elevated rounded-sm p-4 sm:p-5 flex items-start gap-3 text-sm text-[var(--text-secondary)]">
            <Info className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="font-medium text-[var(--text-primary)]">
                Demonstration Calendar Content:
              </strong>{' '}
              The events listed below are unconfirmed sample examples prepared for website review.
              To confirm actual ceremony dates and times at {VERIFIED_TEMPLE_INFO.name}, please
              telephone{' '}
              <a
                href={VERIFIED_TEMPLE_INFO.phone.href}
                className="underline text-[var(--accent-gold)] tabular-nums"
              >
                {VERIFIED_TEMPLE_INFO.phone.display}
              </a>
              .
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center gap-3">
              {/* Timeframe segmented control */}
              <div
                role="tablist"
                aria-label="Event timeframe"
                className="inline-flex items-center p-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                <button
                  role="tab"
                  aria-selected={timeframe === 'upcoming'}
                  type="button"
                  onClick={() => setTimeframe('upcoming')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    timeframe === 'upcoming'
                      ? 'bg-[var(--accent-gold)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Upcoming Events
                </button>
                <button
                  role="tab"
                  aria-selected={timeframe === 'past'}
                  type="button"
                  onClick={() => setTimeframe('past')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                    timeframe === 'past'
                      ? 'bg-[var(--accent-gold)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Past Events
                </button>
              </div>

              {/* Category filters */}
              <div className="flex flex-wrap items-center gap-1.5">
                {EVENT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      category === cat
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search events"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events…"
                className="w-full min-h-[40px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-8 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-gold)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear event search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Event Cards Grid or Empty State */}
          {filteredEvents.length === 0 ? (
            <div className="surface-card rounded-sm py-16 px-6 text-center space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                No {timeframe === 'upcoming' ? 'Upcoming' : 'Past'} Events Found
              </h2>
              <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                No events matched your current filter. Reset the filters below to view all sample
                listings, or call Hai Duc Buddhist Pagoda at 306-565-0539 to inquire about upcoming
                ceremonies.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setCategory('All');
                    setQuery('');
                  }}
                  className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredEvents.map((evt) => (
                <article
                  key={evt.id}
                  className="surface-card rounded-sm overflow-hidden flex flex-col"
                >
                  {evt.imageUrl && (
                    <Link
                      to={`/events/${evt.slug}`}
                      className="block aspect-[4/3] overflow-hidden bg-[var(--bg-elevated)]"
                    >
                      <ResilientImage
                        src={evt.imageUrl}
                        alt={evt.imageAlt || evt.title}
                        fallbackTitle={evt.title}
                        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </Link>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-tertiary)]">
                        <span className="font-medium text-[var(--accent-gold)]">{evt.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[var(--text-secondary)] font-medium">
                          {evt.eventStatus}
                        </span>
                        {evt.isSampleDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Sample Demo</span>
                          </>
                        )}
                      </div>

                      <h2 className="font-serif text-2xl font-medium leading-snug text-[var(--text-primary)]">
                        <Link
                          to={`/events/${evt.slug}`}
                          className="hover:text-[var(--accent-gold)] transition-colors"
                        >
                          {evt.title}
                        </Link>
                      </h2>

                      <div className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                        <p className="flex items-center gap-2">
                          <Calendar
                            className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{evt.dateDisplay}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Clock
                            className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            {evt.startTimeDisplay} – {evt.endTimeDisplay} (Regina, SK)
                          </span>
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin
                            className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{evt.venue} · 901 Cameron Street</span>
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {evt.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2.5">
                      <Link
                        to={`/events/${evt.slug}`}
                        className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
                      >
                        View Details
                      </Link>

                      {evt.registrationEnabled && (
                        <Link
                          to={`/events/${evt.slug}/register`}
                          className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-white text-xs sm:text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors whitespace-nowrap"
                        >
                          Register
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}

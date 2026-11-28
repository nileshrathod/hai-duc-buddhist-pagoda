import {useEffect, useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  Calendar,
  CalendarDays,
  Clock,
  Info,
  LayoutGrid,
  MapPin,
  Repeat,
  Search,
  Star,
  X,
} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {PageBanner} from '../components/PageBanner';
import {ResilientImage} from '../components/ResilientImage';
import {PublicEventCalendar} from '../components/PublicEventCalendar';
import {useSiteData} from '../context/SiteDataContext';
import {getCategoryStyle} from '../utils/categoryStyles';
import {TEMPLE_IMAGES} from '../data/siteConfig';

export function EventsPage() {
  const {events, eventCategories, templeInfo, websiteSettings} = useSiteData();
  const [viewMode, setViewMode] = useState<'month' | 'list'>(websiteSettings.calendarDefaultView);
  const [timeframe, setTimeframe] = useState<'all' | 'upcoming' | 'past'>('upcoming');
  const [categoryId, setCategoryId] = useState<string>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setViewMode(websiteSettings.calendarDefaultView);
  }, [websiteSettings.calendarDefaultView]);

  const calendarFilteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((evt) => {
      if (categoryId !== 'all' && evt.categoryId !== categoryId) return false;
      if (!q) return true;
      return `${evt.title} ${evt.category} ${evt.summary} ${evt.dateDisplay} ${evt.venue}`
        .toLowerCase()
        .includes(q);
    });
  }, [events, categoryId, query]);

  const listFilteredEvents = useMemo(() => {
    return calendarFilteredEvents
      .filter((evt) => (timeframe === 'all' ? true : evt.timeframe === timeframe))
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.calendarSchedule.startIsoLocal.localeCompare(b.calendarSchedule.startIsoLocal);
      });
  }, [calendarFilteredEvents, timeframe]);

  const hasDemoEvents = events.some((e) => e.isSampleDemo);

  return (
    <PageLayout
      title="Events & Calendar"
      description="Explore the Hai Duc Buddhist Pagoda calendar — Buddhist ceremonies, meditation and Dharma talks, seasonal festivals, and community events in Regina, Saskatchewan."
      breadcrumbs={[{label: 'Events & Calendar'}]}
    >
      <PageBanner
        eyebrow="Gatherings & Lunar Observances"
        title="Events & Temple Calendar"
        subtitle="Browse ceremonies, meditation gatherings, festivals, and community events in monthly calendar or list view. Select any event to view full details, save to your calendar, or preview registration."
        imageUrl={TEMPLE_IMAGES.lanternFestival}
        imageAlt="Illustrative evening pagoda courtyard illuminated with warm lotus lanterns"
      />

      <section className="py-12 lg:py-16 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Transparent Notice when demo events are present */}
          {hasDemoEvents && (
            <div className="surface-elevated rounded-sm p-4 sm:p-5 flex items-start gap-3 text-sm text-[var(--text-secondary)]">
              <Info
                className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <strong className="font-medium text-[var(--text-primary)]">
                  Calendar Notice:
                </strong>{' '}
                Entries marked as &ldquo;Sample Demo&rdquo; are unconfirmed examples prepared for
                website review. To confirm ceremony dates and times at {templeInfo.name}, please
                telephone{' '}
                <a
                  href={templeInfo.phoneHref}
                  className="underline text-[var(--accent-gold)] tabular-nums"
                >
                  {templeInfo.phoneDisplay}
                </a>
                .
              </p>
            </div>
          )}

          {/* Controls Bar: Calendar vs List View, Category Filter, and Search */}
          <div className="space-y-4 pb-6 border-b border-[var(--border-subtle)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* View switcher */}
                <div
                  role="tablist"
                  aria-label="Calendar display view"
                  className="inline-flex items-center p-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                >
                  <button
                    role="tab"
                    aria-selected={viewMode === 'month'}
                    type="button"
                    onClick={() => setViewMode('month')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'month'
                        ? 'bg-[var(--accent-gold)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <CalendarDays className="w-4 h-4" aria-hidden="true" />
                    <span>Month Calendar</span>
                  </button>
                  <button
                    role="tab"
                    aria-selected={viewMode === 'list'}
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'list'
                        ? 'bg-[var(--accent-gold)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                    <span>List View</span>
                  </button>
                </div>

                {/* Timeframe segmented control for List View */}
                {viewMode === 'list' && (
                  <div
                    role="group"
                    aria-label="Event timeframe"
                    className="inline-flex items-center p-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  >
                    {(
                      [
                        {id: 'upcoming', label: 'Upcoming'},
                        {id: 'past', label: 'Past'},
                        {id: 'all', label: 'All'},
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        aria-pressed={timeframe === tab.id}
                        onClick={() => setTimeframe(tab.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                          timeframe === tab.id
                            ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-semibold'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Input */}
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

            {/* Accessible Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter events by category"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={categoryId === 'all'}
                onClick={() => setCategoryId('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  categoryId === 'all'
                    ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                All Categories ({events.length})
              </button>
              {eventCategories.map((cat) => {
                const style = getCategoryStyle(eventCategories, cat.id, cat.name);
                const active = categoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategoryId(cat.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${style.dotClass}`}
                      aria-hidden="true"
                    />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Month Calendar View */}
          {viewMode === 'month' ? (
            <PublicEventCalendar
              events={calendarFilteredEvents}
              categories={eventCategories}
              weekStartsOn={websiteSettings.calendarWeekStartsOn}
            />
          ) : listFilteredEvents.length === 0 ? (
            <div className="surface-card rounded-sm py-16 px-6 text-center space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                No Matching Events Found
              </h2>
              <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                No events matched your current filter. Reset the filters below to view all listings,
                or call {templeInfo.name} at {templeInfo.phoneDisplay} to inquire about upcoming
                ceremonies.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setCategoryId('all');
                    setTimeframe('all');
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
              {listFilteredEvents.map((evt) => {
                const catStyle = getCategoryStyle(eventCategories, evt.categoryId, evt.category);
                return (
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
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border font-medium ${catStyle.badgeClass}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${catStyle.dotClass}`}
                              aria-hidden="true"
                            />
                            <span>{evt.category}</span>
                          </span>

                          {evt.featured && (
                            <span className="inline-flex items-center gap-1 text-[var(--accent-gold)] font-medium">
                              <Star className="w-3 h-3" aria-hidden="true" />
                              <span>Featured</span>
                            </span>
                          )}

                          {evt.recurrence !== 'none' && (
                            <span className="inline-flex items-center gap-1 text-[var(--text-tertiary)] capitalize">
                              <Repeat className="w-3 h-3" aria-hidden="true" />
                              <span>{evt.recurrence}</span>
                            </span>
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
                            <span>{evt.venue}</span>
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
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}

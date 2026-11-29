import {useEffect, useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowRight,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Repeat,
  Star,
} from 'lucide-react';
import type {EventCategoryItem} from '../types/cms';
import type {ResolvedTempleEvent} from '../context/SiteDataContext';
import {
  CalendarOccurrence,
  formatReginaDateLabel,
  getCategoryStyle,
  getOccurrencesForMonth,
  splitLocalIso,
} from '../utils/categoryStyles';

interface PublicEventCalendarProps {
  events: ResolvedTempleEvent[];
  categories: EventCategoryItem[];
  weekStartsOn?: 0 | 1;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS_SUN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_MON = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function findInitialMonth(events: ResolvedTempleEvent[]): {year: number; month: number} {
  const upcoming = events
    .filter((e) => e.timeframe === 'upcoming')
    .map((e) => splitLocalIso(e.calendarSchedule.startIsoLocal).date)
    .sort();
  const targetIso = upcoming[0] ?? events[0]?.calendarSchedule.startIsoLocal.split('T')[0];
  if (targetIso) {
    const [y, m] = targetIso.split('-').map(Number);
    if (y && m) {
      return {year: y, month: m - 1};
    }
  }
  const now = new Date();
  return {year: now.getFullYear(), month: now.getMonth()};
}

function findFirstUpcomingDateInMonth(
  occurrencesByDate: Map<string, CalendarOccurrence[]>,
  todayKey: string
): string | null {
  const sortedDates = Array.from(occurrencesByDate.keys()).sort();
  // Prefer earliest date on or after today that has an upcoming event
  for (const dateKey of sortedDates) {
    const dayOccs = occurrencesByDate.get(dateKey) ?? [];
    if (dateKey >= todayKey && dayOccs.some((occ) => occ.event.timeframe === 'upcoming')) {
      return dateKey;
    }
  }
  // Fallback: earliest date in the displayed month with an event marked upcoming
  for (const dateKey of sortedDates) {
    const dayOccs = occurrencesByDate.get(dateKey) ?? [];
    if (dayOccs.some((occ) => occ.event.timeframe === 'upcoming')) {
      return dateKey;
    }
  }
  return null;
}

export function PublicEventCalendar({
  events,
  categories,
  weekStartsOn = 0,
}: PublicEventCalendarProps) {
  const initial = useMemo(() => findInitialMonth(events), [events]);
  const [viewYear, setViewYear] = useState(initial.year);
  const [viewMonth, setViewMonth] = useState(initial.month);
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);

  const todayKey = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
  }, []);

  const monthOccurrences = useMemo(
    () => getOccurrencesForMonth(events, viewYear, viewMonth),
    [events, viewYear, viewMonth]
  );

  const occurrencesByDate = useMemo(() => {
    const map = new Map<string, CalendarOccurrence[]>();
    for (const occ of monthOccurrences) {
      const list = map.get(occ.dateKey) ?? [];
      list.push(occ);
      map.set(occ.dateKey, list);
    }
    return map;
  }, [monthOccurrences]);

  // Auto-select the first upcoming event in the displayed month on load or month/filter change
  useEffect(() => {
    const firstUpcomingKey = findFirstUpcomingDateInMonth(occurrencesByDate, todayKey);
    setSelectedDateKey(firstUpcomingKey);
  }, [viewYear, viewMonth, occurrencesByDate, todayKey]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    const now = new Date();
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
  };

  const jumpToNextEventMonth = () => {
    const target = findInitialMonth(events);
    setViewYear(target.year);
    setViewMonth(target.month);
    const upcomingDate = events
      .filter((e) => e.timeframe === 'upcoming')
      .map((e) => splitLocalIso(e.calendarSchedule.startIsoLocal).date)
      .sort()[0];
    if (upcomingDate) {
      setSelectedDateKey(upcomingDate);
    }
  };

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const leadingEmptyDays =
    weekStartsOn === 1 ? (firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1) : firstDayOfWeek;
  const totalCells = Math.ceil((leadingEmptyDays + daysInMonth) / 7) * 7;

  const weekdayHeaders = weekStartsOn === 1 ? WEEKDAYS_MON : WEEKDAYS_SUN;
  const selectedOccurrences = selectedDateKey ? occurrencesByDate.get(selectedDateKey) ?? [] : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] gap-6 items-start">
      {/* Left Column (~65% on desktop): Calendar Controls, Legend & Month Grid */}
      <div className="space-y-4 min-w-0">
        {/* Calendar Header & Controls */}
        <div className="surface-card rounded-sm p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="Previous month"
              className="inline-flex items-center justify-center min-h-[38px] min-w-[38px] sm:min-h-[40px] sm:min-w-[40px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <h2 className="font-serif text-xl sm:text-[1.75rem] font-medium text-[var(--text-primary)] flex-1 sm:flex-initial sm:min-w-[175px] text-center truncate">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </h2>

            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Next month"
              className="inline-flex items-center justify-center min-h-[38px] min-w-[38px] sm:min-h-[40px] sm:min-w-[40px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer shrink-0"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={goToday}
              className="min-h-[38px] px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] font-medium hover:border-[var(--accent-gold)] cursor-pointer"
            >
              Today
            </button>
            {events.length > 0 && (
              <button
                type="button"
                onClick={jumpToNextEventMonth}
                className="min-h-[38px] px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--accent-gold)] font-medium hover:border-[var(--accent-gold)] cursor-pointer whitespace-nowrap"
              >
                Next Event
              </button>
            )}
            <span className="text-[var(--text-tertiary)] pl-0.5 whitespace-nowrap">
              Regina, SK (CST)
            </span>
          </div>
        </div>

        {/* Month Grid */}
        <div className="surface-card rounded-sm overflow-hidden">
          <div className="grid grid-cols-7 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            {weekdayHeaders.map((day) => (
              <div
                key={day}
                className="py-2 sm:py-2.5 px-0.5 sm:px-1.5 text-center text-[10px] sm:text-xs font-semibold uppercase tracking-normal sm:tracking-wider text-[var(--text-secondary)]"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 divide-x divide-y divide-[var(--border-subtle)]">
            {Array.from({length: totalCells}).map((_, cellIdx) => {
              const dayNum = cellIdx - leadingEmptyDays + 1;
              const isInMonth = dayNum >= 1 && dayNum <= daysInMonth;

              if (!isInMonth) {
                return (
                  <div
                    key={`empty-${cellIdx}`}
                    className="min-h-[58px] sm:min-h-[96px] xl:min-h-[106px] bg-[var(--bg-muted)]/55 p-1 sm:p-1.5"
                    aria-hidden="true"
                  />
                );
              }

              const dateKey = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(
                dayNum
              ).padStart(2, '0')}`;
              const dayEvents = occurrencesByDate.get(dateKey) ?? [];
              const isToday = dateKey === todayKey;
              const isSelected = dateKey === selectedDateKey;

              return (
                <div
                  key={dateKey}
                  onClick={() => setSelectedDateKey(dateKey)}
                  className={`min-h-[58px] sm:min-h-[96px] xl:min-h-[106px] p-1 sm:p-1.5 transition-colors cursor-pointer flex flex-col min-w-0 ${
                    isSelected
                      ? 'bg-[var(--accent-gold-soft)] ring-1 ring-inset ring-[var(--accent-gold)]/55'
                      : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)]/65'
                  }`}
                >
                  <div className="flex items-center justify-between gap-0.5 sm:gap-1 mb-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDateKey(dateKey);
                      }}
                      aria-label={`${formatReginaDateLabel(dateKey)}, ${dayEvents.length} ${
                        dayEvents.length === 1 ? 'event' : 'events'
                      }`}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full text-[11px] sm:text-xs font-medium tabular-nums cursor-pointer shrink-0 ${
                        isToday
                          ? 'bg-[var(--accent-gold)] text-white'
                          : isSelected
                            ? 'border border-[var(--accent-gold)] text-[var(--accent-gold)] font-semibold'
                            : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {dayNum}
                    </button>
                    {dayEvents.length > 0 && (
                      <span className="sm:hidden text-[10px] font-medium text-[var(--accent-gold)] tabular-nums">
                        {dayEvents.length}
                      </span>
                    )}
                  </div>

                  {/* Desktop/tablet event chips */}
                  <div className="hidden sm:flex flex-col gap-1 overflow-hidden">
                    {dayEvents.slice(0, 2).map((occ) => {
                      const style = getCategoryStyle(
                        categories,
                        occ.event.categoryId,
                        occ.event.category
                      );
                      return (
                        <button
                          key={`${occ.event.id}-${dateKey}`}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedDateKey(dateKey);
                          }}
                          className={`w-full text-left px-1.5 py-1 rounded-xs text-[11px] leading-tight truncate transition-colors cursor-pointer ${style.calendarChipClass}`}
                          title={`${occ.event.title} (${occ.event.startTimeDisplay} – ${occ.event.endTimeDisplay}) · ${occ.event.category}`}
                        >
                          <span className="font-medium">{occ.event.title}</span>
                        </button>
                      );
                    })}
                    {dayEvents.length > 2 && (
                      <span className="text-[10px] font-medium text-[var(--accent-gold)] px-1">
                        +{dayEvents.length - 2} more
                      </span>
                    )}
                  </div>

                  {/* Mobile dot indicators */}
                  {dayEvents.length > 0 && (
                    <div className="flex sm:hidden flex-wrap gap-1 mt-auto pt-1">
                      {dayEvents.slice(0, 4).map((occ) => {
                        const style = getCategoryStyle(
                          categories,
                          occ.event.categoryId,
                          occ.event.category
                        );
                        return (
                          <span
                            key={`${occ.event.id}-dot`}
                            className={`w-2 h-2 rounded-full ${style.dotClass}`}
                            aria-hidden="true"
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Color Legend (accessible: color dot + text label) */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-secondary)] pt-0.5">
          <span className="font-medium text-[var(--text-primary)]">Categories:</span>
          {categories.map((cat) => {
            const style = getCategoryStyle(categories, cat.id, cat.name);
            return (
              <span key={cat.id} className="inline-flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${style.dotClass}`} aria-hidden="true" />
                <span>{cat.name}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Right Column (~35% on desktop, stacked below on tablet/mobile): Selected Event Details */}
      <aside
        aria-label="Selected calendar date event details"
        aria-live="polite"
        className="surface-card rounded-sm p-5 sm:p-6 space-y-4 lg:sticky lg:top-24 min-w-0"
      >
        {selectedDateKey && selectedOccurrences.length > 0 ? (
          <>
            <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.14em] font-medium text-[var(--accent-gold)]">
                  Selected Date
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--text-primary)] mt-0.5 leading-snug">
                  {formatReginaDateLabel(selectedDateKey)}
                </h3>
              </div>
              <span className="shrink-0 px-2 py-0.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs text-[var(--text-secondary)] tabular-nums">
                {selectedOccurrences.length}{' '}
                {selectedOccurrences.length === 1 ? 'event' : 'events'}
              </span>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto lg:pr-1">
              {selectedOccurrences.map((occ) => {
                const {event} = occ;
                const style = getCategoryStyle(categories, event.categoryId, event.category);
                return (
                  <article
                    key={`${event.id}-${occ.dateKey}`}
                    className="py-4 first:pt-1 last:pb-0 space-y-3"
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border text-xs font-medium ${style.badgeClass}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${style.dotClass}`}
                          aria-hidden="true"
                        />
                        <span>{event.category}</span>
                      </span>
                      {event.featured && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm border border-[var(--accent-gold)]/40 bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] text-xs font-medium">
                          <Star className="w-3 h-3" aria-hidden="true" />
                          <span>Featured</span>
                        </span>
                      )}
                      {event.recurrence !== 'none' && (
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                          <Repeat className="w-3 h-3" aria-hidden="true" />
                          <span className="capitalize">{event.recurrence}</span>
                        </span>
                      )}
                      {event.isSampleDemo && (
                        <span className="text-xs text-[var(--text-tertiary)]">· Sample Demo</span>
                      )}
                    </div>

                    <h4 className="font-serif text-xl sm:text-2xl font-medium text-[var(--text-primary)] leading-snug">
                      <Link
                        to={`/events/${event.slug}`}
                        className="hover:text-[var(--accent-gold)] transition-colors"
                      >
                        {event.title}
                      </Link>
                    </h4>

                    <div className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                      <p className="flex items-start gap-2">
                        <CalendarIcon
                          className="w-3.5 h-3.5 mt-0.5 text-[var(--accent-gold)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{formatReginaDateLabel(occ.dateKey)}</span>
                      </p>
                      <p className="flex items-start gap-2 tabular-nums">
                        <Clock
                          className="w-3.5 h-3.5 mt-0.5 text-[var(--accent-gold)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {event.startTimeDisplay} – {event.endTimeDisplay} (Regina, SK)
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <MapPin
                          className="w-3.5 h-3.5 mt-0.5 text-[var(--accent-gold)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{event.venue}</span>
                      </p>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {event.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <Link
                        to={`/events/${event.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      {event.registrationEnabled && (
                        <Link
                          to={`/events/${event.slug}/register`}
                          className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-white text-xs sm:text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors whitespace-nowrap"
                        >
                          Register
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <div className="py-8 px-2 text-center space-y-3">
            <CalendarIcon
              className="w-7 h-7 mx-auto text-[var(--accent-gold)] opacity-85"
              aria-hidden="true"
            />
            {selectedDateKey ? (
              <>
                <p className="text-xs uppercase tracking-[0.14em] font-medium text-[var(--accent-gold)]">
                  {formatReginaDateLabel(selectedDateKey)}
                </p>
                <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                  No events scheduled for this date.
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  Select any highlighted date on the calendar to view event details, or navigate to
                  another month.
                </p>
              </>
            ) : (
              <>
                <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                  No upcoming events in {MONTH_NAMES[viewMonth]} {viewYear}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {monthOccurrences.length > 0
                    ? 'Select a date on the calendar to view past events in this month, or jump to the next upcoming gathering.'
                    : 'Use the month arrows or jump directly to the next scheduled temple gathering.'}
                </p>
              </>
            )}

            {events.length > 0 && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={jumpToNextEventMonth}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
                >
                  <span>Jump to Next Scheduled Event</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

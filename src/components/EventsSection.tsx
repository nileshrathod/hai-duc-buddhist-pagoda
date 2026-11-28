import {Link} from 'react-router-dom';
import {ArrowRight, Calendar, Clock, MapPin} from 'lucide-react';
import {SAMPLE_EVENTS, TempleEvent} from '../data/eventsData';
import {ResilientImage} from './ResilientImage';

interface EventsSectionProps {
  events?: TempleEvent[];
}

export function EventsSection({events}: EventsSectionProps) {
  const upcomingEvents = (events ?? SAMPLE_EVENTS).filter((evt) => evt.timeframe === 'upcoming');

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              Events &amp; Ceremonies
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[var(--text-primary)]">
              Sample Gatherings &amp; Observances
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              The listings below are unconfirmed demonstration examples illustrating how Buddhist
              festivals, meditation sessions, and community gatherings can be explored, saved to a
              personal calendar, and registered for once official dates are confirmed.
            </p>
          </div>

          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)] transition-colors whitespace-nowrap"
          >
            <span>View All Events</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-10 text-center space-y-3">
            <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              No Upcoming Events Currently Listed
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
              Please contact Hai Duc Buddhist Pagoda by telephone at 306-565-0539 to inquire about
              upcoming lunar calendar observances and ceremonies.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {upcomingEvents.slice(0, 3).map((evt) => (
              <article
                key={evt.id}
                className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] overflow-hidden flex flex-col"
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
                      <span className="text-[var(--text-secondary)]">
                        {evt.eventStatus} {evt.isSampleDemo ? '(Demo)' : ''}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium leading-snug text-[var(--text-primary)]">
                      <Link
                        to={`/events/${evt.slug}`}
                        className="hover:text-[var(--accent-gold)] transition-colors"
                      >
                        {evt.title}
                      </Link>
                    </h3>

                    <div className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
                        <span>{evt.dateDisplay}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
                        <span>
                          {evt.startTimeDisplay} – {evt.endTimeDisplay} (Regina, SK)
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
                        <span>{evt.venue} · 901 Cameron St</span>
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {evt.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                    <Link
                      to={`/events/${evt.slug}`}
                      className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
                    >
                      View Details
                    </Link>

                    {evt.registrationEnabled && (
                      <Link
                        to={`/events/${evt.slug}/register`}
                        className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-white text-xs sm:text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors whitespace-nowrap"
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
  );
}

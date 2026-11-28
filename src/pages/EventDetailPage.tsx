import {Link, useParams} from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  Phone,
  Repeat,
  Star,
} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {ResilientImage} from '../components/ResilientImage';
import {AddToCalendarMenu} from '../components/AddToCalendarMenu';
import {GoogleMapsBrandIcon} from '../components/BrandIcons';
import {useSiteData} from '../context/SiteDataContext';
import {getCategoryStyle} from '../utils/categoryStyles';
import {isValidSafeUrl} from '../storage/siteStore';

const RECURRENCE_LABELS: Record<string, string> = {
  weekly: 'Recurring Weekly',
  monthly: 'Recurring Monthly',
  annual: 'Recurring Annually',
};

export function EventDetailPage() {
  const {slug} = useParams<{slug: string}>();
  const {getEventBySlug, events, eventCategories, templeInfo} = useSiteData();
  const event = getEventBySlug(slug);

  if (!event) {
    return (
      <PageLayout
        title="Event Not Found"
        description="The requested event listing could not be found."
        breadcrumbs={[{label: 'Events & Ceremonies', to: '/events'}, {label: 'Event Not Found'}]}
      >
        <section className="py-24 bg-[var(--bg-page)]">
          <div className="mx-auto max-w-xl px-4 sm:px-6 text-center space-y-5">
            <h1 className="font-serif text-4xl font-medium text-[var(--text-primary)]">
              Event Not Found
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              This event link may have changed or is no longer listed. Return to our Events &amp;
              Ceremonies directory to browse current listings.
            </p>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Events</span>
            </Link>
          </div>
        </section>
      </PageLayout>
    );
  }

  const otherEvents = events.filter((item) => item.id !== event.id).slice(0, 2);
  const categoryStyle = getCategoryStyle(eventCategories, event.categoryId, event.category);
  const bannerImage = event.resolvedImageUrl || event.imageUrl;
  const hasValidExternalUrl = Boolean(event.externalInfoUrl && isValidSafeUrl(event.externalInfoUrl));

  return (
    <PageLayout
      title={event.title}
      description={event.summary}
      breadcrumbs={[
        {label: 'Events & Ceremonies', to: '/events'},
        {label: event.title},
      ]}
    >
      {/* Large Event Photographic Banner */}
      {bannerImage ? (
        <section className="relative border-b border-[var(--border-subtle)] overflow-hidden">
          <div className="relative h-[300px] sm:h-[400px] lg:h-[440px] w-full bg-[var(--bg-elevated)]">
            <ResilientImage
              src={bannerImage}
              alt={event.imageAlt || event.title}
              fallbackTitle={event.title}
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#12100D]/88 via-[#12100D]/40 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 z-10">
              <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10 space-y-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#E3C484]">
                  <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] font-medium">
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full ${categoryStyle.dotClass}`}
                    />
                    {event.category}
                  </span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span className="text-[#F5F0E6]">{event.eventStatus}</span>
                  {event.featured && (
                    <>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#E3C484]">
                        <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        Featured
                      </span>
                    </>
                  )}
                  {event.recurrence !== 'none' && RECURRENCE_LABELS[event.recurrence] && (
                    <>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#F5F0E6]">
                        <Repeat className="w-3.5 h-3.5" aria-hidden="true" />
                        {RECURRENCE_LABELS[event.recurrence]}
                      </span>
                    </>
                  )}
                  {event.isSampleDemo && (
                    <>
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                      <span className="text-[#E6DFD2]">Demonstration Example</span>
                    </>
                  )}
                </div>
                <h1 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] text-[#FAF8F2] max-w-4xl">
                  {event.title}
                </h1>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="py-12 sm:py-16 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border font-medium ${categoryStyle.badgeClass}`}
              >
                <span aria-hidden="true" className={`w-2 h-2 rounded-full ${categoryStyle.dotClass}`} />
                {event.category}
              </span>
              <span className="text-[var(--text-secondary)]">{event.eventStatus}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1] text-[var(--text-primary)] max-w-4xl">
              {event.title}
            </h1>
          </div>
        </section>
      )}

      <section className="py-12 lg:py-16 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Back Link */}
          <div>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Events</span>
            </Link>
          </div>

          {/* Transparent Demo Notice */}
          {event.isSampleDemo && (
            <div className="surface-elevated rounded-sm p-4 sm:p-5 flex items-start gap-3 text-sm text-[var(--text-secondary)]">
              <Info className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="font-medium text-[var(--text-primary)]">
                  Unconfirmed Sample Event:
                </strong>{' '}
                {event.confirmationNote} Please call{' '}
                <a
                  href={templeInfo.phoneHref}
                  className="underline text-[var(--accent-gold)] tabular-nums"
                >
                  {templeInfo.phoneDisplay}
                </a>{' '}
                before making travel plans.
              </p>
            </div>
          )}

          {/* Main 2-Column Editorial Detail Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Main Reading Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* Primary Action Strip */}
              <div className="flex flex-wrap items-center gap-3 pb-8 border-b border-[var(--border-subtle)]">
                {event.registrationEnabled ? (
                  <Link
                    to={`/events/${event.slug}/register`}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors whitespace-nowrap"
                  >
                    <span>Register for This Event</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm text-[var(--text-secondary)]">
                    {event.eventStatus} — Registration Unavailable
                  </span>
                )}

                {hasValidExternalUrl && event.externalInfoUrl && (
                  <a
                    href={event.externalInfoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
                  >
                    <span>External Info / Registration</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                <AddToCalendarMenu event={event} />
              </div>

              {/* About This Event */}
              <div className="space-y-4">
                <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
                  About This Gathering
                </h2>
                <div className="space-y-4 text-[15px] sm:text-base leading-[1.8] text-[var(--text-secondary)] max-w-prose">
                  {event.fullDescription.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* What Attendees Can Expect */}
              <div className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                  What Attendees Can Expect
                </h2>
                <ul className="space-y-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-prose">
                  {event.whatToExpect.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preparation Instructions */}
              <div className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                  Preparation &amp; Visitor Etiquette
                </h2>
                <ul className="space-y-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-prose">
                  {event.preparationInstructions.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)] shrink-0"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Registration Requirements & Accessibility */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[var(--border-subtle)]">
                <div className="surface-card rounded-sm p-6 space-y-2.5">
                  <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                    Registration Information
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {event.registrationRequirements}
                  </p>
                </div>

                <div className="surface-card rounded-sm p-6 space-y-2.5">
                  <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                    Accessibility &amp; Visitor Notes
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {event.accessibilityInfo}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sticky Event Summary Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="surface-card rounded-sm p-6 sm:p-7 space-y-5">
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  Date, Time &amp; Venue
                </h2>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Date</dt>
                      <dd className="font-medium text-[var(--text-primary)] mt-0.5">
                        {event.dateDisplay}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Time</dt>
                      <dd className="font-medium text-[var(--text-primary)] mt-0.5 tabular-nums">
                        {event.startTimeDisplay} – {event.endTimeDisplay}
                      </dd>
                      <dd className="text-xs text-[var(--text-tertiary)]">
                        Regina, Saskatchewan (CST · America/Regina)
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Venue</dt>
                      <dd className="font-medium text-[var(--text-primary)] mt-0.5">
                        {event.venue}
                      </dd>
                      <dd className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {event.address}
                      </dd>
                    </div>
                  </div>

                  {event.registrationDeadline && (
                    <div className="pt-3 border-t border-[var(--border-subtle)]">
                      <dt className="text-xs text-[var(--text-tertiary)]">Registration Status</dt>
                      <dd className="text-sm font-medium text-[var(--accent-gold)] mt-0.5">
                        {event.eventStatus} {event.isSampleDemo ? '(Demo Mode)' : ''}
                      </dd>
                      <dd className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {event.registrationDeadline}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  {event.registrationEnabled && (
                    <Link
                      to={`/events/${event.slug}/register`}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
                    >
                      <span>Register for This Event</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}

                  <a
                    href={templeInfo.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
                  >
                    <GoogleMapsBrandIcon className="w-4 h-4 text-[var(--accent-gold)]" />
                    <span>Get Directions on Google Maps</span>
                  </a>

                  <a
                    href={templeInfo.phoneHref}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
                    <span>Confirm by Phone: {templeInfo.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* More Events */}
          {otherEvents.length > 0 && (
            <div className="pt-12 border-t border-[var(--border-subtle)] space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                  More Events &amp; Gatherings
                </h2>
                <Link
                  to="/events"
                  className="text-sm font-medium text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)]"
                >
                  View All Events
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {otherEvents.map((item) => (
                  <Link
                    key={item.id}
                    to={`/events/${item.slug}`}
                    className="surface-card rounded-sm p-6 hover:border-[var(--accent-gold)] transition-colors space-y-2"
                  >
                    <p className="text-xs text-[var(--accent-gold)] font-medium">
                      {item.category} · {item.eventStatus}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {item.dateDisplay} · {item.startTimeDisplay} – {item.endTimeDisplay}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}

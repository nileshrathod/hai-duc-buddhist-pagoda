import React, {useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  MapPin,
  Phone,
} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {AddToCalendarMenu} from '../components/AddToCalendarMenu';
import {getEventBySlug} from '../data/eventsData';
import {VERIFIED_TEMPLE_INFO} from '../data/siteConfig';
import {submitEventRegistrationDemo, SubmissionResult} from '../services/formService';

interface RegistrationErrors {
  fullName?: string;
  email?: string;
  attendees?: string;
  privacyConsent?: string;
}

interface ConfirmedSnapshot {
  fullName: string;
  email: string;
  phone?: string;
  attendees: number;
  accessibilityNeeds?: string;
  notes?: string;
  result: SubmissionResult;
}

export function EventRegistrationPage() {
  const {slug} = useParams<{slug: string}>();
  const event = getEventBySlug(slug);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [attendees, setAttendees] = useState(1);
  const [accessibilityNeeds, setAccessibilityNeeds] = useState('');
  const [notes, setNotes] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedSnapshot | null>(null);

  if (!event) {
    return (
      <PageLayout
        title="Event Registration"
        description="The requested event registration page could not be found."
        breadcrumbs={[{label: 'Events & Ceremonies', to: '/events'}, {label: 'Not Found'}]}
      >
        <section className="py-24 bg-[var(--bg-page)]">
          <div className="mx-auto max-w-xl px-4 sm:px-6 text-center space-y-5">
            <h1 className="font-serif text-4xl font-medium text-[var(--text-primary)]">
              Event Not Found
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              We could not locate the event you wished to register for. Please browse our events
              directory to choose an available listing.
            </p>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to All Events</span>
            </Link>
          </div>
        </section>
      </PageLayout>
    );
  }

  const validate = (): RegistrationErrors => {
    const next: RegistrationErrors = {};
    if (!fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!Number.isInteger(attendees) || attendees < 1 || attendees > 10) {
      next.attendees = 'Please select between 1 and 10 attendees.';
    }
    if (!privacyConsent) {
      next.privacyConsent = 'Please acknowledge the Privacy Policy to preview registration.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const result = await submitEventRegistrationDemo({
        eventId: event.id,
        eventSlug: event.slug,
        eventTitle: event.title,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        attendees,
        accessibilityNeeds: accessibilityNeeds.trim() || undefined,
        notes: notes.trim() || undefined,
        privacyConsent,
      });

      setConfirmed({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        attendees,
        accessibilityNeeds: accessibilityNeeds.trim() || undefined,
        notes: notes.trim() || undefined,
        result,
      });
      window.scrollTo({top: 0, behavior: 'smooth'});
    } catch {
      setSubmitError('Unable to record the demonstration preview. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    'w-full min-h-[44px] rounded-md border px-3.5 py-2.5 text-sm bg-[var(--bg-page)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:outline-none focus:border-[var(--accent-gold)]';

  return (
    <PageLayout
      title={`Register — ${event.title}`}
      description={`Register interest for ${event.title} at Hai Duc Buddhist Pagoda in Regina, Saskatchewan (demonstration mode).`}
      breadcrumbs={[
        {label: 'Events & Ceremonies', to: '/events'},
        {label: event.title, to: `/events/${event.slug}`},
        {label: 'Register'},
      ]}
    >
      <section className="py-12 lg:py-16 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to={`/events/${event.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Event Details</span>
            </Link>
          </div>

          {confirmed ? (
            /* Full-Page Confirmation Screen */
            <div className="surface-card rounded-sm p-6 sm:p-10 space-y-8">
              <div className="space-y-3 pb-6 border-b border-[var(--border-subtle)]">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[var(--accent-gold)]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Demonstration Confirmation</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
                  Demo Registration Preview Recorded
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                  {confirmed.result.notice}
                </p>
                <p className="text-xs text-[var(--text-tertiary)] tabular-nums">
                  Demo Reference: {confirmed.result.referenceId} · Recorded locally at{' '}
                  {confirmed.result.timestamp}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                    Event Details
                  </h2>
                  <dl className="space-y-2.5 text-sm">
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Event</dt>
                      <dd className="font-medium text-[var(--text-primary)]">{event.title}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Date</dt>
                      <dd className="text-[var(--text-secondary)]">{event.dateDisplay}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Time</dt>
                      <dd className="text-[var(--text-secondary)] tabular-nums">
                        {event.startTimeDisplay} – {event.endTimeDisplay} (Regina, SK)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Location</dt>
                      <dd className="text-[var(--text-secondary)]">
                        {event.venue}, {event.address}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="space-y-3">
                  <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                    Your Preview Details
                  </h2>
                  <dl className="space-y-2.5 text-sm">
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Full Name</dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        {confirmed.fullName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Email</dt>
                      <dd className="text-[var(--text-secondary)]">{confirmed.email}</dd>
                    </div>
                    {confirmed.phone && (
                      <div>
                        <dt className="text-xs text-[var(--text-tertiary)]">Phone</dt>
                        <dd className="text-[var(--text-secondary)] tabular-nums">
                          {confirmed.phone}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-xs text-[var(--text-tertiary)]">Attendees</dt>
                      <dd className="text-[var(--text-secondary)] tabular-nums">
                        {confirmed.attendees}
                      </dd>
                    </div>
                    {confirmed.accessibilityNeeds && (
                      <div>
                        <dt className="text-xs text-[var(--text-tertiary)]">
                          Accessibility / Seating
                        </dt>
                        <dd className="text-[var(--text-secondary)]">
                          {confirmed.accessibilityNeeds}
                        </dd>
                      </div>
                    )}
                    {confirmed.notes && (
                      <div>
                        <dt className="text-xs text-[var(--text-tertiary)]">Additional Notes</dt>
                        <dd className="text-[var(--text-secondary)]">{confirmed.notes}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>

              <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3.5">
                <AddToCalendarMenu event={event} />

                <Link
                  to={`/events/${event.slug}`}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
                >
                  Back to Event Page
                </Link>

                <Link
                  to="/events"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md text-sm font-medium text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)] transition-colors"
                >
                  Browse All Events
                </Link>
              </div>
            </div>
          ) : !event.registrationEnabled ? (
            <div className="surface-card rounded-sm p-8 sm:p-10 text-center space-y-4">
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
                Registration Is Currently Closed
              </h1>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto">
                Online registration is not open for <strong>{event.title}</strong> (
                {event.eventStatus}). Please telephone Hai Duc Buddhist Pagoda at{' '}
                <a
                  href={VERIFIED_TEMPLE_INFO.phone.href}
                  className="underline text-[var(--accent-gold)] tabular-nums"
                >
                  {VERIFIED_TEMPLE_INFO.phone.display}
                </a>{' '}
                for current schedule information.
              </p>
              <div className="pt-2">
                <Link
                  to="/events"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)]"
                >
                  View Upcoming Events
                </Link>
              </div>
            </div>
          ) : (
            /* Full-Page Registration Form + Event Summary */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Registration Form */}
              <div className="lg:col-span-8 surface-card rounded-sm p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="space-y-2 pb-5 border-b border-[var(--border-subtle)]">
                  <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
                    Event Registration (Demonstration Mode)
                  </p>
                  <h1 className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[var(--text-primary)]">
                    Register for {event.title}
                  </h1>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Complete the fields below to preview the registration workflow.
                  </p>
                </div>

                <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  <Info
                    className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                  <p>
                    <strong className="font-medium text-[var(--text-primary)]">
                      Prototype Demonstration Notice:
                    </strong>{' '}
                    No live booking backend is connected yet. Submitting this form previews a local
                    confirmation only — it does not send your information to the temple or reserve
                    a seat. To confirm attendance directly, please call{' '}
                    <a
                      href={VERIFIED_TEMPLE_INFO.phone.href}
                      className="underline text-[var(--accent-gold)] tabular-nums"
                    >
                      {VERIFIED_TEMPLE_INFO.phone.display}
                    </a>
                    .
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Auto-populated Event Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-sm">
                    <div>
                      <span className="block text-xs text-[var(--text-tertiary)]">Event Name</span>
                      <span className="font-medium text-[var(--text-primary)]">{event.title}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-[var(--text-tertiary)]">
                        Date &amp; Time
                      </span>
                      <span className="text-[var(--text-primary)]">
                        {event.dateDisplay} · {event.startTimeDisplay} – {event.endTimeDisplay}
                      </span>
                    </div>
                  </div>

                  {/* Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="reg-fullname"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Full Name <span className="text-[var(--accent-gold)]">*</span>
                      </label>
                      <input
                        id="reg-fullname"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({...p, fullName: undefined}));
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'reg-fullname-err' : undefined}
                        placeholder="Your full name"
                        className={`${inputBase} ${
                          errors.fullName
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-[var(--border-subtle)]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="reg-fullname-err" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reg-email"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Email Address <span className="text-[var(--accent-gold)]">*</span>
                      </label>
                      <input
                        id="reg-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({...p, email: undefined}));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'reg-email-err' : undefined}
                        placeholder="you@example.com"
                        className={`${inputBase} ${
                          errors.email
                            ? 'border-red-600 dark:border-red-400'
                            : 'border-[var(--border-subtle)]'
                        }`}
                      />
                      {errors.email && (
                        <p id="reg-email-err" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Optional Phone & Attendees */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="reg-phone"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Phone Number{' '}
                        <span className="text-xs font-normal text-[var(--text-tertiary)]">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="reg-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="306-555-0199"
                        className={`${inputBase} border-[var(--border-subtle)]`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reg-attendees"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Number of Attendees <span className="text-[var(--accent-gold)]">*</span>
                      </label>
                      <select
                        id="reg-attendees"
                        name="attendees"
                        value={attendees}
                        onChange={(e) => setAttendees(Number(e.target.value))}
                        className={`${inputBase} border-[var(--border-subtle)]`}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                          <option key={count} value={count}>
                            {count} {count === 1 ? 'Attendee' : 'Attendees'}
                          </option>
                        ))}
                      </select>
                      {errors.attendees && (
                        <p className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                          {errors.attendees}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Accessibility / Seating */}
                  <div>
                    <label
                      htmlFor="reg-accessibility"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Accessibility Requirements or Seating Preferences{' '}
                      <span className="text-xs font-normal text-[var(--text-tertiary)]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="reg-accessibility"
                      name="accessibilityNeeds"
                      type="text"
                      value={accessibilityNeeds}
                      onChange={(e) => setAccessibilityNeeds(e.target.value)}
                      placeholder="e.g., Chair seating preferred, mobility assistance"
                      className={`${inputBase} border-[var(--border-subtle)]`}
                    />
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label
                      htmlFor="reg-notes"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Additional Notes{' '}
                      <span className="text-xs font-normal text-[var(--text-tertiary)]">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="reg-notes"
                      name="notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any questions or notes for your visit"
                      className={`${inputBase} min-h-[110px] resize-y border-[var(--border-subtle)]`}
                    />
                  </div>

                  {/* Privacy Consent */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={privacyConsent}
                        onChange={(e) => {
                          setPrivacyConsent(e.target.checked);
                          if (errors.privacyConsent) {
                            setErrors((p) => ({...p, privacyConsent: undefined}));
                          }
                        }}
                        aria-invalid={Boolean(errors.privacyConsent)}
                        aria-describedby={errors.privacyConsent ? 'reg-consent-err' : undefined}
                        className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--accent-gold)] cursor-pointer"
                      />
                      <span className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        I acknowledge the{' '}
                        <Link
                          to="/privacy"
                          className="underline text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)]"
                        >
                          Privacy Policy
                        </Link>{' '}
                        and understand that this registration form operates in prototype
                        demonstration mode without transmitting my information or reserving a seat.
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p
                        id="reg-consent-err"
                        className="mt-1.5 text-xs text-red-700 dark:text-red-400"
                      >
                        {errors.privacyConsent}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p role="alert" className="text-sm text-red-700 dark:text-red-400">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                      <span>
                        {isSubmitting
                          ? 'Recording Demo Registration…'
                          : 'Complete Demo Registration'}
                      </span>
                    </button>

                    <Link
                      to={`/events/${event.slug}`}
                      className="inline-flex items-center justify-center min-h-[46px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
                    >
                      Cancel
                    </Link>
                  </div>
                </form>
              </div>

              {/* Right Column: Compact Event Reference Card */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 surface-card rounded-sm p-6 space-y-5">
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  Event Summary
                </h2>
                <div className="space-y-3.5 text-sm text-[var(--text-secondary)]">
                  <p className="font-serif text-xl font-medium text-[var(--text-primary)] leading-snug">
                    {event.title}
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Calendar
                      className="w-4 h-4 mt-0.5 text-[var(--accent-gold)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{event.dateDisplay}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock
                      className="w-4 h-4 mt-0.5 text-[var(--accent-gold)] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      {event.startTimeDisplay} – {event.endTimeDisplay} (Regina, SK)
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 mt-0.5 text-[var(--accent-gold)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {event.venue}
                      <br />
                      {event.address}
                    </span>
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <AddToCalendarMenu event={event} />
                  <a
                    href={VERIFIED_TEMPLE_INFO.phone.href}
                    className="flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--accent-gold)] tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
                    <span>Questions? Call {VERIFIED_TEMPLE_INFO.phone.display}</span>
                  </a>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}

import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {CheckCircle2, Info, Loader2} from 'lucide-react';
import {submitContactInquiry, SubmissionResult} from '../services/formService';

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
  privacyConsent?: string;
}

export function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) {
      nextErrors.subject = 'Please provide a brief subject for your inquiry.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    if (!privacyConsent) {
      nextErrors.privacyConsent = 'Please confirm that you have read the Privacy Policy.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await submitContactInquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        subject: subject.trim(),
        message: message.trim(),
        privacyConsent,
      });
      setResult(response);
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setPrivacyConsent(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    'w-full rounded-md border px-3.5 py-2.5 text-sm bg-[var(--bg-page)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:outline-none focus:border-[var(--accent-gold)]';

  return (
    <div className="surface-card rounded-sm p-6 sm:p-8">
      <div className="mb-6 pb-5 border-b border-[var(--border-subtle)]">
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
          Send a Message
        </h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
          Have a question about visiting, Buddhist study, or community gatherings? Complete the
          form below.
        </p>
        <div className="mt-4 flex items-start gap-2.5 rounded-sm bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 text-xs text-[var(--text-secondary)] leading-relaxed">
          <Info className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
          <p>
            <strong className="font-medium text-[var(--text-primary)]">Prototype Demonstration Mode:</strong>{' '}
            No backend email service is connected yet, so submissions are previewed locally and not
            transmitted to the temple. For immediate inquiries, please call{' '}
            <a href="tel:+13065650539" className="underline text-[var(--accent-gold)]">
              306-565-0539
            </a>
            .
          </p>
        </div>
      </div>

      {result ? (
        <div
          role="status"
          className="rounded-sm border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] p-6 space-y-3"
        >
          <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
            <CheckCircle2 className="w-5 h-5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
            <h3 className="font-serif text-2xl font-medium">
              Demo Submission Recorded
            </h3>
          </div>
          <p className="text-sm text-[var(--text-primary)] leading-relaxed">{result.notice}</p>
          <p className="text-xs text-[var(--text-secondary)] tabular-nums">
            Reference: {result.referenceId} · Recorded at {result.timestamp} (local preview only)
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setResult(null)}
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              Compose Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
              >
                Full Name <span className="text-[var(--accent-gold)]">*</span>
              </label>
              <input
                id="contact-name"
                name="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({...prev, fullName: undefined}));
                }}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                placeholder="Your full name"
                className={`${inputBase} ${
                  errors.fullName ? 'border-red-600 dark:border-red-400' : 'border-[var(--border-subtle)]'
                }`}
              />
              {errors.fullName && (
                <p id="contact-name-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
              >
                Email Address <span className="text-[var(--accent-gold)]">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="you@example.com"
                className={`${inputBase} ${
                  errors.email ? 'border-red-600 dark:border-red-400' : 'border-[var(--border-subtle)]'
                }`}
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="contact-phone"
                className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
              >
                Phone Number <span className="text-xs font-normal text-[var(--text-tertiary)]">(Optional)</span>
              </label>
              <input
                id="contact-phone"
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
                htmlFor="contact-subject"
                className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
              >
                Subject <span className="text-[var(--accent-gold)]">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({...prev, subject: undefined}));
                }}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="Visiting hours, teachings, or general inquiry"
                className={`${inputBase} ${
                  errors.subject ? 'border-red-600 dark:border-red-400' : 'border-[var(--border-subtle)]'
                }`}
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                  {errors.subject}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
            >
              Message <span className="text-[var(--accent-gold)]">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({...prev, message: undefined}));
              }}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder="How may we assist you?"
              className={`${inputBase} resize-y ${
                errors.message ? 'border-red-600 dark:border-red-400' : 'border-[var(--border-subtle)]'
              }`}
            />
            {errors.message && (
              <p id="contact-message-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                {errors.message}
              </p>
            )}
          </div>

          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={privacyConsent}
                onChange={(e) => {
                  setPrivacyConsent(e.target.checked);
                  if (errors.privacyConsent) {
                    setErrors((prev) => ({...prev, privacyConsent: undefined}));
                  }
                }}
                aria-invalid={Boolean(errors.privacyConsent)}
                aria-describedby={errors.privacyConsent ? 'contact-consent-error' : undefined}
                className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--accent-gold)] cursor-pointer"
              />
              <span className="text-xs leading-relaxed text-[var(--text-secondary)]">
                I acknowledge the{' '}
                <Link to="/privacy" className="underline text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)]">
                  Privacy Policy
                </Link>{' '}
                and understand that this prototype form operates in demonstration mode without
                transmitting messages to an external server.
              </span>
            </label>
            {errors.privacyConsent && (
              <p id="contact-consent-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400">
                {errors.privacyConsent}
              </p>
            )}
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>{isSubmitting ? 'Recording Demo Inquiry…' : 'Preview Inquiry Submission (Demo)'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

import React, {useState} from 'react';
import {CheckCircle2, ChevronDown, Info, Loader2, Phone} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {PageBanner} from '../components/PageBanner';
import {
  DONATION_ALLOCATION_AREAS,
  DONATION_FAQ,
  DonationProviderResponse,
  EXAMPLE_DONATION_AMOUNTS,
  initiateDonationDemo,
} from '../data/donationData';
import {TEMPLE_IMAGES, VERIFIED_TEMPLE_INFO} from '../data/siteConfig';

const DESIGNATIONS = [
  'General Temple Support',
  'Sanctuary Upkeep & Utilities',
  'Festivals & Altar Offerings',
  'Community Hospitality',
];

export function DonatePage() {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedPreset, setSelectedPreset] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [designation, setDesignation] = useState(DESIGNATIONS[0]);
  const [donorName, setDonorName] = useState('');
  const [dedicationNote, setDedicationNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [demoResponse, setDemoResponse] = useState<DonationProviderResponse | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(DONATION_FAQ[0].id);

  const effectiveAmount = customAmount.trim() !== '' ? Number(customAmount) : (selectedPreset ?? 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(effectiveAmount) || effectiveAmount <= 0) {
      setError('Please select a suggested example amount or enter a positive custom amount.');
      return;
    }
    setError(null);
    setIsProcessing(true);
    try {
      const response = await initiateDonationDemo({
        amountCad: effectiveAmount,
        frequency,
        designation,
        donorName: donorName.trim() || undefined,
        note: dedicationNote.trim() || undefined,
      });
      setDemoResponse(response);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <PageLayout
      title="Support & Dana (Offerings)"
      description="Learn how community generosity supports Buddhist temple upkeep, ceremonies, and hospitality. Demonstration donation controls — official payment details to be confirmed with Hai Duc Buddhist Pagoda."
      breadcrumbs={[{label: 'Donate'}]}
    >
      <PageBanner
        eyebrow="Generosity & Stewardship (Dana)"
        title="Supporting Temple Life"
        subtitle="In Buddhist tradition, generosity (Dana) nurtures both the community sanctuary and a peaceful, open heart. Please note that online payments are not active in this prototype."
        imageUrl={TEMPLE_IMAGES.lotusGarden}
        imageAlt="Illustrative lotus blossoms emerging from tranquil water in a temple garden"
      />

      <section className="py-16 lg:py-24 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Mandatory Official Payment Notice */}
          <div className="surface-elevated rounded-sm p-5 sm:p-6 flex items-start gap-3 text-sm text-[var(--text-secondary)]">
            <Info className="w-5 h-5 mt-0.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
            <div className="space-y-1.5 leading-relaxed">
              <p className="font-medium text-[var(--text-primary)]">
                Demonstration-Only Controls — Confirm Official Payment Details Directly
              </p>
              <p>
                This page illustrates a transparent, replaceable donation interface prepared for
                review by Hai Duc Buddhist Pagoda. No real payments are processed here, and no
                banking details, e-transfer addresses, charitable registration numbers, or tax
                deductibility claims are published until officially verified and authorized by
                temple leadership. To confirm how offerings are accepted, please call{' '}
                <a
                  href={VERIFIED_TEMPLE_INFO.phone.href}
                  className="underline text-[var(--accent-gold)] tabular-nums"
                >
                  {VERIFIED_TEMPLE_INFO.phone.display}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Why & How Donations Are Used */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
                  Stewardship &amp; Gratitude
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
                  How Community Offerings Sustain a Pagoda
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  Buddhist pagodas are traditionally sustained through voluntary community
                  generosity rather than membership fees. Every offering — large or small — helps
                  keep the sanctuary welcoming for prayer, study, and cultural continuity.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {DONATION_ALLOCATION_AREAS.map((area, idx) => (
                  <div
                    key={area.id}
                    className="pt-4 border-t border-[var(--border-subtle)] space-y-2"
                  >
                    <span className="text-xs font-medium text-[var(--accent-gold)] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="surface-card rounded-sm p-6 space-y-2">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Speak Directly with the Pagoda
                </p>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  For official offering arrangements, memorial dedications, or volunteer support at{' '}
                  {VERIFIED_TEMPLE_INFO.address.street}, please telephone the temple directly.
                </p>
                <a
                  href={VERIFIED_TEMPLE_INFO.phone.href}
                  className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)] tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{VERIFIED_TEMPLE_INFO.phone.display}</span>
                </a>
              </div>
            </div>

            {/* Right: Configurable Demonstration Donation Interface */}
            <div className="lg:col-span-6 surface-card rounded-sm p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-[var(--border-subtle)] space-y-1.5">
                <p className="text-xs font-medium text-[var(--accent-gold)]">
                  Demonstration Interface · No Real Payment Processed
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                  Sample Offering Preview
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Structured to connect to an authorized payment provider (such as Stripe) once
                  approved by temple leadership.
                </p>
              </div>

              {demoResponse ? (
                <div
                  role="status"
                  className="rounded-sm border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-soft)] p-6 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
                    <CheckCircle2 className="w-5 h-5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
                    <h3 className="font-serif text-2xl font-medium">
                      Demonstration Preview Complete
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                    {demoResponse.message}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                    Preview Reference: {demoResponse.referenceCode}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setDemoResponse(null)}
                      className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
                    >
                      Reset Demo Preview
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Frequency toggle */}
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                      Offering Frequency (Demo)
                    </span>
                    <div className="grid grid-cols-2 gap-2 p-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)]">
                      <button
                        type="button"
                        onClick={() => setFrequency('one-time')}
                        className={`min-h-[40px] rounded-sm text-sm font-medium transition-colors cursor-pointer ${
                          frequency === 'one-time'
                            ? 'bg-[var(--accent-gold)] text-white'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        One-Time
                      </button>
                      <button
                        type="button"
                        onClick={() => setFrequency('monthly')}
                        className={`min-h-[40px] rounded-sm text-sm font-medium transition-colors cursor-pointer ${
                          frequency === 'monthly'
                            ? 'bg-[var(--accent-gold)] text-white'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        Monthly
                      </button>
                    </div>
                  </div>

                  {/* Suggested Amounts */}
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                      Suggested Example Amounts (CAD)
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {EXAMPLE_DONATION_AMOUNTS.map((amt) => {
                        const isSelected = selectedPreset === amt && customAmount.trim() === '';
                        return (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => {
                              setSelectedPreset(amt);
                              setCustomAmount('');
                              setError(null);
                            }}
                            className={`min-h-[44px] rounded-md border text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            ${amt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom Amount */}
                  <div>
                    <label
                      htmlFor="custom-donation-amount"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Custom Amount (CAD)
                    </label>
                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[var(--text-tertiary)]"
                      >
                        $
                      </span>
                      <input
                        id="custom-donation-amount"
                        type="number"
                        min="1"
                        step="1"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedPreset(null);
                          setError(null);
                        }}
                        placeholder="Enter another amount"
                        className="w-full min-h-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] pl-8 pr-4 py-2 text-sm tabular-nums text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-gold)]"
                      />
                    </div>
                  </div>

                  {/* Designation */}
                  <div>
                    <label
                      htmlFor="donation-designation"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Purpose (Example)
                    </label>
                    <select
                      id="donation-designation"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      className="w-full min-h-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
                    >
                      {DESIGNATIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Optional Name & Note */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="donor-name"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Name <span className="text-xs font-normal text-[var(--text-tertiary)]">(Optional)</span>
                      </label>
                      <input
                        id="donor-name"
                        type="text"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder="Optional"
                        className="w-full min-h-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="dedication-note"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Dedication Note <span className="text-xs font-normal text-[var(--text-tertiary)]">(Optional)</span>
                      </label>
                      <input
                        id="dedication-note"
                        type="text"
                        value={dedicationNote}
                        onChange={(e) => setDedicationNote(e.target.value)}
                        placeholder="In memory or gratitude of…"
                        className="w-full min-h-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
                      />
                    </div>
                  </div>

                  {error && <p className="text-xs text-red-700 dark:text-red-400">{error}</p>}

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {isProcessing && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span className="tabular-nums">
                      Preview Demo Offering{' '}
                      {effectiveAmount > 0 ? `($${effectiveAmount.toFixed(2)} CAD)` : ''}
                    </span>
                  </button>

                  <p className="text-[11px] text-center text-[var(--text-tertiary)]">
                    Demonstration-only control · No card details collected · No charge occurs
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Donation FAQ */}
          <div className="pt-12 border-t border-[var(--border-subtle)] max-w-3xl space-y-6">
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {DONATION_FAQ.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full flex items-center justify-between gap-4 py-4 text-left text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[var(--accent-gold)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

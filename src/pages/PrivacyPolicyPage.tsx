import {PageLayout} from '../components/PageLayout';
import {PageBanner} from '../components/PageBanner';
import {VERIFIED_TEMPLE_INFO} from '../data/siteConfig';

export function PrivacyPolicyPage() {
  return (
    <PageLayout
      title="Privacy Policy"
      description="Privacy notice for the Hai Duc Buddhist Pagoda website prototype, including local theme preferences, demonstration forms, and Google Maps Platform terms."
      breadcrumbs={[{label: 'Privacy Policy'}]}
    >
      <PageBanner
        eyebrow="Transparency & Respect"
        title="Privacy Policy"
        subtitle="How this website handles visitor preferences, demonstration forms, and third-party mapping services."
      />

      <section className="py-16 lg:py-20 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10 text-[15px] leading-[1.8] text-[var(--text-secondary)]">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
              1. Prototype Status &amp; Information Collection
            </h2>
            <p>
              This website is a demonstration prototype prepared for {VERIFIED_TEMPLE_INFO.name}{' '}
              ({VERIFIED_TEMPLE_INFO.address.fullSingleLine}). It does not include advertising
              trackers, behavioural profiling scripts, or unauthorized third-party analytics.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
              2. Browser Local Storage (Theme Preference)
            </h2>
            <p>
              To provide a comfortable reading experience, this website stores your selected Light
              or Dark theme preference in your browser&apos;s local storage under the key{' '}
              <code className="font-mono text-xs text-[var(--text-primary)]">hai-duc-theme</code>.
              This setting remains strictly on your device and is never transmitted to an external
              server.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
              3. Contact, Event RSVP &amp; Donation Forms (Demonstration Mode)
            </h2>
            <p>
              All forms on this website — including the Contact form, sample Event RSVP form, and
              sample Donation preview — currently operate in client-side demonstration mode. Entries
              are validated in your browser to preview functionality and are not stored in a
              database, emailed, or processed for payment.
            </p>
            <p>
              If temple leadership activates an email service or authorized payment processor in the
              future, this Privacy Policy should be updated to describe the specific providers,
              retention periods, and contact officer before public launch.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
              4. Google Maps Platform &amp; External Links
            </h2>
            <p>
              The Visit Us, Contact Us, and Home pages integrate interactive Google Maps features
              provided by Google Maps Platform to help visitors locate{' '}
              {VERIFIED_TEMPLE_INFO.address.street} in Regina, Saskatchewan. Use of Google Maps
              features is subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)]"
              >
                Google Maps/Google Earth Additional Terms of Service
              </a>{' '}
              and the{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)]"
              >
                Google Privacy Policy
              </a>
              .
            </p>
            <p>
              This site also links to external pages such as Google Maps and Instagram. Once you
              leave this website, your interactions are governed by those services&apos; respective
              privacy policies.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
              5. Contact Regarding Privacy
            </h2>
            <p>
              If you have questions regarding {VERIFIED_TEMPLE_INFO.name}, please telephone{' '}
              <a
                href={VERIFIED_TEMPLE_INFO.phone.href}
                className="underline text-[var(--accent-gold)] tabular-nums"
              >
                {VERIFIED_TEMPLE_INFO.phone.display}
              </a>{' '}
              or visit {VERIFIED_TEMPLE_INFO.address.fullSingleLine}.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

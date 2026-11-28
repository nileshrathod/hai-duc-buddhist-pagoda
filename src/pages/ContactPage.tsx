import {Clock, Mail, MapPin, Phone} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {PageBanner} from '../components/PageBanner';
import {ContactForm} from '../components/ContactForm';
import {LocationMap} from '../components/LocationMap';
import {SocialLocationLinks} from '../components/SocialLocationLinks';
import {
  TEMPLE_IMAGES,
  UNCONFIRMED_PLACEHOLDERS,
  VERIFIED_TEMPLE_INFO,
} from '../data/siteConfig';

export function ContactPage() {
  return (
    <PageLayout
      title="Contact Us"
      description="Contact Hai Duc Buddhist Pagoda in Regina, Saskatchewan. Verified telephone number (306-565-0539), address at 901 Cameron Street, Google Maps directions, and inquiry form."
      breadcrumbs={[{label: 'Contact Us'}]}
    >
      <PageBanner
        eyebrow="Get in Touch"
        title="Contact Hai Duc Buddhist Pagoda"
        subtitle="Reach out by telephone for visiting hours and temple inquiries, or preview our structured contact form below."
        imageUrl={TEMPLE_IMAGES.meditationHall}
        imageAlt="Illustrative peaceful wooden meditation hall bathed in warm natural light"
      />

      <section className="py-16 lg:py-24 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="surface-card rounded-sm p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
                    Temple Information
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Direct public contact details for {VERIFIED_TEMPLE_INFO.name}.
                  </p>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Address</p>
                      <p className="text-[var(--text-secondary)] mt-0.5">
                        {VERIFIED_TEMPLE_INFO.name}
                        <br />
                        {VERIFIED_TEMPLE_INFO.address.street}
                        <br />
                        {VERIFIED_TEMPLE_INFO.address.city},{' '}
                        {VERIFIED_TEMPLE_INFO.address.province}{' '}
                        {VERIFIED_TEMPLE_INFO.address.postalCode},{' '}
                        {VERIFIED_TEMPLE_INFO.address.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Telephone</p>
                      <a
                        href={VERIFIED_TEMPLE_INFO.phone.href}
                        className="inline-block mt-0.5 text-base font-medium text-[var(--accent-gold)] hover:underline tabular-nums"
                      >
                        {VERIFIED_TEMPLE_INFO.phone.display}
                      </a>
                      <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
                        Tap on mobile devices to dial directly.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Visiting Hours</p>
                      <p className="text-[var(--text-secondary)] mt-0.5">
                        {UNCONFIRMED_PLACEHOLDERS.visitingHoursNotice}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Email</p>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {UNCONFIRMED_PLACEHOLDERS.emailNotice}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[var(--border-subtle)] space-y-3">
                  <p className="text-xs uppercase tracking-wider font-medium text-[var(--text-tertiary)]">
                    Maps &amp; Social Channels
                  </p>
                  <SocialLocationLinks variant="labeled" includeDirections />
                </div>
              </div>
            </div>

            {/* Validated Contact Form Column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          {/* Interactive Google Map */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
                Location Map
              </p>
              <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
                901 Cameron Street, Regina
              </h2>
            </div>
            <LocationMap heightClass="h-[380px] sm:h-[440px]" />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

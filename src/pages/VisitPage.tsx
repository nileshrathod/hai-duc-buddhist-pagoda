import {Link} from 'react-router-dom';
import {ArrowRight, Clock, MapPin, Phone} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {PageBanner} from '../components/PageBanner';
import {LocationMap} from '../components/LocationMap';
import {SocialLocationLinks} from '../components/SocialLocationLinks';
import {VISITOR_ETIQUETTE_GUIDELINES} from '../data/traditionsData';
import {TEMPLE_IMAGES} from '../data/siteConfig';
import {useSiteData} from '../context/SiteDataContext';

export function VisitPage() {
  const {templeInfo} = useSiteData();

  return (
    <PageLayout
      title="Visit Us"
      description={`Plan your visit to ${templeInfo.name} at ${templeInfo.address.fullSingleLine}. Interactive Google Map, directions, telephone number, and visitor etiquette.`}
      breadcrumbs={[{label: 'Visit Us'}]}
    >
      <PageBanner
        eyebrow="Plan Your Visit"
        title={`Visiting ${templeInfo.name}`}
        subtitle={`Directions to ${templeInfo.address.street} in ${templeInfo.address.city}, telephone contact to confirm visiting hours, and gentle etiquette guidance for guests.`}
        imageUrl={TEMPLE_IMAGES.lotusGarden}
        imageAlt="Illustrative blooming lotus flowers in a peaceful pagoda pond"
      />

      {/* Location & Interactive Map */}
      <section className="py-16 lg:py-24 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="surface-card rounded-sm p-6 sm:p-8 space-y-6">
                <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
                  Address &amp; Visiting Details
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[var(--text-primary)]">
                        {templeInfo.name}
                      </p>
                      <p className="text-[var(--text-secondary)]">
                        {templeInfo.address.street}
                      </p>
                      <p className="text-[var(--text-secondary)]">
                        {templeInfo.address.city},{' '}
                        {templeInfo.address.province}{' '}
                        {templeInfo.address.postalCode},{' '}
                        {templeInfo.address.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-[var(--text-tertiary)]">Telephone</p>
                      <a
                        href={templeInfo.phoneHref}
                        className="text-base font-medium text-[var(--accent-gold)] hover:underline tabular-nums"
                      >
                        {templeInfo.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs text-[var(--text-tertiary)]">Visiting Hours</p>
                      <p className="text-[var(--text-primary)] font-medium whitespace-pre-line">
                        {templeInfo.openingHours.trim()
                          ? templeInfo.openingHours
                          : templeInfo.openingHoursPlaceholderNote}
                      </p>
                      {templeInfo.visitorInstructions.trim() && (
                        <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed whitespace-pre-line">
                          {templeInfo.visitorInstructions}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <p className="text-xs uppercase tracking-wider font-medium text-[var(--text-tertiary)]">
                    Directions &amp; Community Links
                  </p>
                  <SocialLocationLinks variant="labeled" includeDirections placement="visit" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <LocationMap heightClass="h-[400px] sm:h-[460px]" />
              <p className="text-xs text-[var(--text-tertiary)] leading-relaxed">
                Map location is resolved dynamically via Google Maps Platform for{' '}
                {templeInfo.address.fullSingleLine}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preparing for Your Visit */}
      <section className="py-16 lg:py-24 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
                Before You Arrive
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
                Simple Guidelines for a Peaceful Visit
              </h2>
            </div>
            <Link
              to="/traditions#etiquette"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)]"
            >
              <span>Full Temple Etiquette Guide</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VISITOR_ETIQUETTE_GUIDELINES.map((item) => (
              <div
                key={item.id}
                className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-6 space-y-2"
              >
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.guidance}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

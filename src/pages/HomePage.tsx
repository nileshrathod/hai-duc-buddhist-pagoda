import {useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, Clock, MapPin, Phone} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {HeroSection} from '../components/HeroSection';
import {WelcomeSection} from '../components/WelcomeSection';
import {PhilosophySection} from '../components/PhilosophySection';
import {TempleHighlights} from '../components/TempleHighlights';
import {EventsSection} from '../components/EventsSection';
import {GalleryGrid} from '../components/GalleryGrid';
import {FullscreenGalleryViewer} from '../components/FullscreenGalleryViewer';
import {LocationMap} from '../components/LocationMap';
import {SocialLocationLinks} from '../components/SocialLocationLinks';
import {GALLERY_IMAGES} from '../data/galleryData';
import {UNCONFIRMED_PLACEHOLDERS, VERIFIED_TEMPLE_INFO} from '../data/siteConfig';

export function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerElRef = useRef<HTMLElement | null>(null);

  const previewImages = GALLERY_IMAGES.slice(0, 6);

  const handleOpenGallery = (index: number, triggerEl: HTMLElement) => {
    triggerElRef.current = triggerEl;
    setLightboxIndex(index);
  };

  return (
    <PageLayout
      title="Hai Duc Buddhist Pagoda — Regina, Saskatchewan"
      description="Welcome to Hai Duc Buddhist Pagoda in Regina, Saskatchewan. Explore Buddhist philosophy, Vietnamese Mahayana temple traditions, full-screen gallery, and visiting information."
    >
      <HeroSection />
      <WelcomeSection />
      <PhilosophySection />
      <TempleHighlights />
      <EventsSection />

      {/* Gallery Preview */}
      <section className="py-20 lg:py-28 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
                Visual Sanctuary
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[var(--text-primary)]">
                Spaces of Stillness &amp; Devotion
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Select any photograph to open the full-screen viewer. Illustrative Vietnamese
                Buddhist imagery is displayed in this prototype and structured for easy replacement
                with authorized temple photography.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <GalleryGrid
            images={previewImages}
            onSelectImage={handleOpenGallery}
            variant="preview"
          />
        </div>
      </section>

      {/* Visit the Pagoda */}
      <section className="py-20 lg:py-28 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
                  Visit the Pagoda
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.15] text-[var(--text-primary)]">
                  Find Us in Regina
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  Whether you are visiting for quiet reflection, attending a ceremony, or learning
                  about Buddhist philosophy for the first time, we welcome respectful visits.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[var(--border-subtle)] text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">
                      {VERIFIED_TEMPLE_INFO.name}
                    </p>
                    <p className="text-[var(--text-secondary)]">
                      {VERIFIED_TEMPLE_INFO.address.street}
                    </p>
                    <p className="text-[var(--text-secondary)]">
                      {VERIFIED_TEMPLE_INFO.address.city},{' '}
                      {VERIFIED_TEMPLE_INFO.address.province}{' '}
                      {VERIFIED_TEMPLE_INFO.address.postalCode},{' '}
                      {VERIFIED_TEMPLE_INFO.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone
                    className="w-4 h-4 shrink-0 text-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[var(--text-tertiary)]">Telephone</p>
                    <a
                      href={VERIFIED_TEMPLE_INFO.phone.href}
                      className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors tabular-nums"
                    >
                      {VERIFIED_TEMPLE_INFO.phone.display}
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
                    <p className="text-[var(--text-secondary)]">
                      {UNCONFIRMED_PLACEHOLDERS.visitingHoursNotice}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <SocialLocationLinks variant="labeled" includeDirections />
              </div>
            </div>

            <div className="lg:col-span-7">
              <LocationMap heightClass="h-[360px] sm:h-[420px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Community Invitation */}
      <section className="py-20 lg:py-24 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
            Open Hearts &amp; Quiet Welcome
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.15] text-[var(--text-primary)]">
            Everyone Is Welcome to Learn and Reflect
          </h2>
          <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl mx-auto">
            Whether you share Vietnamese Buddhist heritage or are encountering Buddhist teachings
            for the very first time, we invite you to learn, ask questions respectfully, and plan a
            peaceful visit.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
            >
              Contact the Temple
            </Link>
            <Link
              to="/visit"
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
            >
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>

      <FullscreenGalleryViewer
        images={previewImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        returnFocusTo={triggerElRef.current}
      />
    </PageLayout>
  );
}

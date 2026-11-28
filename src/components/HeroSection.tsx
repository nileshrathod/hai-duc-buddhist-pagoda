import {Link} from 'react-router-dom';
import {ArrowRight, MapPin, Phone} from 'lucide-react';
import {TEMPLE_IMAGES, UNCONFIRMED_PLACEHOLDERS, VERIFIED_TEMPLE_INFO} from '../data/siteConfig';
import {ResilientImage} from './ResilientImage';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
      <div className="relative min-h-[76vh] sm:min-h-[82vh] flex items-end lg:items-center">
        <div className="absolute inset-0">
          <ResilientImage
            src={TEMPLE_IMAGES.heroPagoda}
            alt="Illustrative view of a traditional Vietnamese Buddhist pagoda sanctuary surrounded by lotus waters and warm golden sunlight"
            fallbackTitle="Hai Duc Buddhist Pagoda"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#12100D]/90 via-[#12100D]/55 to-[#12100D]/30 lg:bg-gradient-to-r lg:from-[#12100D]/88 lg:via-[#12100D]/55 lg:to-[#12100D]/20"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm tracking-[0.18em] uppercase font-medium text-[#E3C484]">
              A place of peace, wisdom &amp; compassion
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08] text-[#FAF8F2]">
              Discover Peace Within
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#E6DFD2] max-w-xl">
              Welcome to Hai Duc Buddhist Pagoda, a place to explore Buddhist teachings, nurture
              compassion, and connect with a community rooted in spiritual practice and cultural
              heritage.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors duration-200 whitespace-nowrap"
              >
                <span>Explore the Pagoda</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/visit"
                className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-md border border-[#F5F0E6]/45 bg-black/30 text-[#FAF8F2] text-sm font-medium backdrop-blur-xs hover:bg-white/15 hover:border-[#E3C484] transition-colors duration-200 whitespace-nowrap"
              >
                Plan Your Visit
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet operational location ribbon */}
      <div className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
              <span>{VERIFIED_TEMPLE_INFO.address.street}, Regina, SK S4T 2S5</span>
            </span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              ·
            </span>
            <a
              href={VERIFIED_TEMPLE_INFO.phone.href}
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent-gold)] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
              <span>{VERIFIED_TEMPLE_INFO.phone.display}</span>
            </a>
          </div>
          <p className="text-xs text-[var(--text-tertiary)]">
            {UNCONFIRMED_PLACEHOLDERS.visitingHoursNotice}
          </p>
        </div>
      </div>
    </section>
  );
}

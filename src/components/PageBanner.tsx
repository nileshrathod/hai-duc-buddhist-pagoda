import {ResilientImage} from './ResilientImage';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  imageAlt?: string;
}

export function PageBanner({eyebrow, title, subtitle, imageUrl, imageAlt}: PageBannerProps) {
  if (!imageUrl) {
    return (
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              {eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] text-[var(--text-primary)]">
              {title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {subtitle}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
      <div className="relative min-h-[300px] sm:min-h-[360px] flex items-end">
        <div className="absolute inset-0">
          <ResilientImage
            src={imageUrl}
            alt={imageAlt || title}
            fallbackTitle={title}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#12100D]/90 via-[#12100D]/60 to-[#12100D]/30"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-3xl space-y-3.5">
            <p className="text-xs tracking-[0.18em] uppercase font-medium text-[#E3C484]">
              {eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] text-[#FAF8F2]">
              {title}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#E6DFD2] max-w-2xl">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

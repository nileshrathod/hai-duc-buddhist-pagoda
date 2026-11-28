import {Link} from 'react-router-dom';
import {ArrowRight, Info} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {PageBanner} from '../components/PageBanner';
import {ResilientImage} from '../components/ResilientImage';
import {TRADITIONS_SECTIONS, VISITOR_ETIQUETTE_GUIDELINES} from '../data/traditionsData';
import {TEMPLE_IMAGES, VERIFIED_TEMPLE_INFO} from '../data/siteConfig';

export function TraditionsPage() {
  return (
    <PageLayout
      title="Temple & Traditions"
      description="Explore Buddhist temple architecture, Buddha statues, incense offerings, chanting, seasonal festivals, and respectful visitor etiquette."
      breadcrumbs={[{label: 'Temple & Traditions'}]}
    >
      <PageBanner
        eyebrow="Sacred Customs & Visitor Etiquette"
        title="Temple & Traditions"
        subtitle="Understanding the symbolism of Buddhist spaces, living devotional customs, and how to visit with ease and respect."
        imageUrl={TEMPLE_IMAGES.incenseCeremony}
        imageAlt="Illustrative bronze incense censer with soft incense smoke and silk sanctuary lanterns"
      />

      {/* Transparent customs disclaimer */}
      <section className="py-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 max-w-4xl text-sm text-[var(--text-secondary)] leading-relaxed">
            <Info className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
            <p>
              Buddhist customs and liturgical schedules vary thoughtfully from one pagoda to
              another. The guide below introduces general Vietnamese Mahayana Buddhist traditions;
              please call {VERIFIED_TEMPLE_INFO.name} at{' '}
              <a
                href={VERIFIED_TEMPLE_INFO.phone.href}
                className="text-[var(--accent-gold)] underline tabular-nums"
              >
                {VERIFIED_TEMPLE_INFO.phone.display}
              </a>{' '}
              to confirm specific practices or ceremonies currently held in Regina.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Editorial Sections */}
      <section className="py-16 lg:py-24 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
          {TRADITIONS_SECTIONS.map((sec, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  {sec.imageUrl && (
                    <figure className="surface-card rounded-sm overflow-hidden">
                      <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-elevated)]">
                        <ResilientImage
                          src={sec.imageUrl}
                          alt={sec.imageCaption || sec.title}
                          fallbackTitle={sec.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {sec.imageCaption && (
                        <figcaption className="px-4 py-3 text-xs font-serif italic text-[var(--text-tertiary)] border-t border-[var(--border-subtle)]">
                          {sec.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>

                <div className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
                    {sec.eyebrow}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.15] text-[var(--text-primary)]">
                    {sec.title}
                  </h2>
                  <p className="text-[15px] sm:text-base leading-[1.8] text-[var(--text-secondary)] max-w-prose">
                    {sec.description}
                  </p>
                  <ul className="space-y-3 pt-2 border-t border-[var(--border-subtle)] text-sm leading-relaxed text-[var(--text-secondary)]">
                    {sec.details.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Respectful Visitor Etiquette */}
      <section
        id="etiquette"
        className="scroll-mt-24 py-16 lg:py-24 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              Visitor Guidance
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
              Respectful Conduct, Attire &amp; Photography Etiquette
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              First-time visitors are always welcome — you do not need to know every custom before
              arriving. A few simple gestures help preserve the peaceful atmosphere for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {VISITOR_ETIQUETTE_GUIDELINES.map((guide, idx) => (
              <div
                key={guide.id}
                className="pt-5 border-t border-[var(--border-subtle)] space-y-2.5"
              >
                <span className="text-xs font-medium text-[var(--accent-gold)] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {guide.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {guide.guidance}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[var(--text-secondary)]">
              Ready to visit 901 Cameron Street? Find directions and telephone information.
            </p>
            <Link
              to="/visit"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

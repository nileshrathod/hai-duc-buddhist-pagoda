import {Link} from 'react-router-dom';
import {ArrowRight, Info} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {PageBanner} from '../components/PageBanner';
import {ResilientImage} from '../components/ResilientImage';
import {
  TEMPLE_IMAGES,
  UNCONFIRMED_PLACEHOLDERS,
  VERIFIED_TEMPLE_INFO,
} from '../data/siteConfig';

const GUIDING_VALUES = [
  {
    title: 'Compassion',
    detail:
      'Responding to the joys and hardships of life with warmth, generosity, and care for all living beings.',
  },
  {
    title: 'Wisdom',
    detail:
      'Cultivating clear insight into impermanence, interdependence, and wholesome conduct through study and reflection.',
  },
  {
    title: 'Community',
    detail:
      'Preserving a welcoming spiritual home where elders, families, youth, and neighbours in Regina gather in harmony.',
  },
  {
    title: 'Spiritual Reflection',
    detail:
      'Offering quiet sanctuary for prayer, mindfulness, gratitude, and remembrance across life’s seasons.',
  },
];

export function AboutPage() {
  return (
    <PageLayout
      title="About Us"
      description="Learn about Hai Duc Buddhist Pagoda in Regina, Saskatchewan — its role in the Vietnamese Mahayana Buddhist community, guiding values, and heritage."
      breadcrumbs={[{label: 'About Us'}]}
    >
      <PageBanner
        eyebrow="About Hai Duc Buddhist Pagoda"
        title="Rooted in Compassion, Wisdom, and Heritage"
        subtitle="A place of quiet spiritual refuge and cultural continuity for the Vietnamese Mahayana Buddhist community and neighbours in Regina, Saskatchewan."
        imageUrl={TEMPLE_IMAGES.heroPagoda}
        imageAlt="Illustrative Vietnamese Buddhist pagoda exterior in warm golden sunlight"
      />

      {/* Introduction & Role */}
      <section className="py-16 lg:py-24 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
                Our Sanctuary in Regina
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.15] text-[var(--text-primary)]">
                Serving Spiritual &amp; Cultural Life on Cameron Street
              </h2>
              <div className="space-y-4 text-[15px] sm:text-base leading-[1.8] text-[var(--text-secondary)] max-w-prose">
                <p>
                  Situated at {VERIFIED_TEMPLE_INFO.address.street} in Regina, Saskatchewan,{' '}
                  {VERIFIED_TEMPLE_INFO.name} provides a dedicated space for religious observance,
                  quiet prayer, and community belonging within the{' '}
                  {VERIFIED_TEMPLE_INFO.traditionContext}.
                </p>
                <p>
                  In Vietnamese culture, a pagoda (<em>Chùa</em>) is far more than a building. It
                  is a gentle anchor of remembrance and renewal — a place where families mark lunar
                  festivals, honour parents and ancestors, seek peace during times of transition,
                  and share the timeless ethical teachings of Shakyamuni Buddha with younger
                  generations.
                </p>
                <p>
                  At the same time, Buddhist sanctuaries have historically welcomed respectful
                  guests from all walks of life. Visitors who wish to learn about Buddhist
                  philosophy, sit quietly in reflection, or experience cultural hospitality are
                  warmly encouraged to connect with the temple before visiting.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5 surface-card rounded-sm p-6 sm:p-8 space-y-5">
              <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                Verified Temple Overview
              </h3>
              <dl className="divide-y divide-[var(--border-subtle)] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-tertiary)]">Temple Name</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {VERIFIED_TEMPLE_INFO.name}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-tertiary)]">Tradition</dt>
                  <dd className="text-right text-[var(--text-primary)]">
                    Vietnamese Mahayana Buddhism
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-tertiary)]">Address</dt>
                  <dd className="text-right text-[var(--text-primary)]">
                    901 Cameron Street, Regina, SK S4T 2S5
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-tertiary)]">Telephone</dt>
                  <dd className="text-right tabular-nums">
                    <a
                      href={VERIFIED_TEMPLE_INFO.phone.href}
                      className="text-[var(--accent-gold)] hover:underline"
                    >
                      {VERIFIED_TEMPLE_INFO.phone.display}
                    </a>
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[var(--text-tertiary)]">Historical Archive</dt>
                  <dd className="text-right text-[var(--text-secondary)]">
                    Founding history to be confirmed by temple leadership
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Guiding Values */}
      <section className="py-16 lg:py-24 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              Guiding Principles
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
              Compassion, Wisdom, Community &amp; Reflection
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {GUIDING_VALUES.map((val, idx) => (
              <div key={val.title} className="pt-5 border-t border-[var(--border-subtle)] space-y-2.5">
                <span className="text-xs font-medium text-[var(--accent-gold)] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage & Sacred Spaces Photo Section */}
      <section className="py-16 lg:py-24 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              Heritage &amp; Sacred Spaces
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
              Vietnamese Mahayana Tradition
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Vietnamese Mahayana Buddhism brings together serene meditation, sutra chanting,
              devotion to Shakyamuni Buddha and Bodhisattva Avalokiteshvara (Quan Thế Âm), and
              deep respect for family and elders. Historical milestones specific to Hai Duc
              Buddhist Pagoda will be added here once verified and approved by temple leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="surface-card rounded-sm overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={TEMPLE_IMAGES.goldenBuddhaAltar}
                  alt="Illustrative gilded golden Buddha altar inside a Vietnamese Buddhist sanctuary hall"
                  fallbackTitle="Main Sanctuary Altar"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs font-serif italic text-[var(--text-secondary)] border-t border-[var(--border-subtle)]">
                Illustrative sanctuary altar photograph — replaceable with verified interior images
                of Hai Duc Buddhist Pagoda.
              </figcaption>
            </figure>

            <figure className="surface-card rounded-sm overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={TEMPLE_IMAGES.meditationHall}
                  alt="Illustrative wooden meditation hall bathed in gentle morning daylight"
                  fallbackTitle="Meditation & Reflection Space"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs font-serif italic text-[var(--text-secondary)] border-t border-[var(--border-subtle)]">
                Illustrative contemplation hall — symbolizing spaces dedicated to mindfulness,
                study, and stillness.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Leadership & Stewardship Placeholder Section */}
      <section className="py-16 lg:py-24 bg-[var(--bg-surface)] border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-8">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              Stewardship &amp; Coordination
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
              Temple Leadership &amp; Community Roles
            </h2>
            <div className="flex items-start gap-2.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-xs sm:text-sm text-[var(--text-secondary)]">
              <Info className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
              <p>
                Placeholder structure prepared for authorized temple administrators. No individual
                names, biographies, or titles are listed until officially approved by Hai Duc
                Buddhist Pagoda.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {UNCONFIRMED_PLACEHOLDERS.leadershipRoles.map((entry) => (
              <div
                key={entry.id}
                className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-6 space-y-3"
              >
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  {entry.role}
                </h3>
                <p className="text-xs font-medium text-[var(--accent-gold)]">{entry.statusNote}</p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entry.responsibility}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Our Pagoda CTA */}
      <section className="py-16 lg:py-20 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
            Visit Our Pagoda
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            View directions to 901 Cameron Street in Regina, review respectful visiting etiquette,
            or call the temple to confirm visiting hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              to="/visit"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/buddhism"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
            >
              <span>Explore Buddhist Teachings</span>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

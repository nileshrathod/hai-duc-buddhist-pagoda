import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {TEMPLE_IMAGES} from '../data/siteConfig';
import {useSiteData} from '../context/SiteDataContext';
import {ResilientImage} from './ResilientImage';

export function WelcomeSection() {
  const {templeInfo} = useSiteData();
  const previewParagraphs = templeInfo.aboutParagraphs.slice(0, 2);

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-page)]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] h-full flex flex-col">
              <div className="aspect-[4/3] lg:flex-1 lg:aspect-auto overflow-hidden">
                <ResilientImage
                  src={TEMPLE_IMAGES.goldenBuddhaAltar}
                  alt="Illustrative golden Buddha sanctuary altar adorned with white lotus blossoms and warm candlelight"
                  fallbackTitle="Buddha Sanctuary"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="px-4 py-3 text-xs italic font-serif text-[var(--text-tertiary)] border-t border-[var(--border-subtle)]">
                Illustrative Vietnamese Buddhist sanctuary imagery — replaceable with authorized
                photographs of {templeInfo.name}.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              Welcome to Our Sanctuary
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[var(--text-primary)]">
              {templeInfo.aboutHeading || 'A Sanctuary for Peace and Reflection'}
            </h2>
            <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[var(--text-secondary)] max-w-prose">
              {previewParagraphs.length > 0 ? (
                previewParagraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)
              ) : (
                <p>{templeInfo.shortIntro}</p>
              )}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)] transition-colors group"
              >
                <span>Learn More About Us</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

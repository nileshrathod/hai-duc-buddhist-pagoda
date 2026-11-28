import {Link} from 'react-router-dom';
import {Mail, MapPin, Phone} from 'lucide-react';
import {PRIMARY_NAV_LINKS, SECONDARY_NAV_LINKS} from '../data/siteConfig';
import {useSiteData} from '../context/SiteDataContext';
import {PagodaLogo} from './PagodaLogo';
import {SocialLocationLinks} from './SocialLocationLinks';

export function SiteFooter() {
  const {templeInfo, websiteSettings} = useSiteData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <PagodaLogo />
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-[var(--text-secondary)]">
              {templeInfo.footerText}
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-tertiary)] max-w-sm">
              {templeInfo.openingHours || templeInfo.openingHoursPlaceholderNote}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold text-[var(--text-primary)] mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[var(--accent-gold)] transition-colors">
                  Home
                </Link>
              </li>
              {PRIMARY_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-[var(--accent-gold)] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold text-[var(--text-primary)] mb-4">
              Visitor Info
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SECONDARY_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-[var(--accent-gold)] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              Location &amp; Contact
            </h2>
            <address className="not-italic space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-gold)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-[var(--text-primary)]">{templeInfo.name}</p>
                  <p>{templeInfo.address.street}</p>
                  <p>
                    {templeInfo.address.city}, {templeInfo.address.province}{' '}
                    {templeInfo.address.postalCode}, {templeInfo.address.country}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 shrink-0 text-[var(--accent-gold)]"
                  aria-hidden="true"
                />
                <a
                  href={templeInfo.phoneHref}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors tabular-nums"
                >
                  {templeInfo.phoneDisplay}
                </a>
              </div>

              {templeInfo.publicEmail && (
                <div className="flex items-center gap-2.5">
                  <Mail
                    className="w-4 h-4 shrink-0 text-[var(--accent-gold)]"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${templeInfo.publicEmail}`}
                    className="text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors"
                  >
                    {templeInfo.publicEmail}
                  </a>
                </div>
              )}
            </address>

            <div className="pt-2">
              <SocialLocationLinks variant="labeled" placement="footer" includeDirections />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-tertiary)]">
          <p>
            © {currentYear} {templeInfo.copyrightText}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
              Privacy Policy
            </Link>
            {websiteSettings.showPrototypeFooterNotice && (
              <>
                <span aria-hidden="true">·</span>
                <span>Prototype website — sample events &amp; placeholder photography noted</span>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

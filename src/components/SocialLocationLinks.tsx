import {Mail, MapPin, Phone} from 'lucide-react';
import {VERIFIED_TEMPLE_INFO} from '../data/siteConfig';
import {FacebookBrandIcon, GoogleMapsBrandIcon, InstagramBrandIcon} from './BrandIcons';

interface SocialLocationLinksProps {
  /** 'icons' displays compact accessible icon buttons; 'labeled' pairs each icon with a concise readable label */
  variant?: 'icons' | 'labeled';
  includePhone?: boolean;
  includeDirections?: boolean;
  className?: string;
}

export function SocialLocationLinks({
  variant = 'labeled',
  includePhone = false,
  includeDirections = true,
  className = '',
}: SocialLocationLinksProps) {
  const {links, phone, verifiedEmail} = VERIFIED_TEMPLE_INFO;

  const iconButtonClass =
    'inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors duration-200';

  const labeledButtonClass =
    'inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors duration-200 whitespace-nowrap';

  const primaryLabeledClass =
    'inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-white text-xs sm:text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors duration-200 whitespace-nowrap';

  if (variant === 'icons') {
    return (
      <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
        <a
          href={links.googleMapsListing}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Hai Duc Buddhist Pagoda on Google Maps"
          title="Google Maps — Hai Duc Buddhist Pagoda"
          className={iconButtonClass}
        >
          <GoogleMapsBrandIcon className="w-[18px] h-[18px]" />
        </a>

        {includeDirections && (
          <a
            href={links.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get directions to Hai Duc Buddhist Pagoda on Google Maps"
            title="Get Directions (901 Cameron Street, Regina)"
            className={iconButtonClass}
          >
            <MapPin className="w-[18px] h-[18px]" aria-hidden="true" />
          </a>
        )}

        <a
          href={links.instagramLocation}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Hai Duc Buddhist Pagoda Instagram location"
          title="Instagram — Hai Duc Buddhist Pagoda"
          className={iconButtonClass}
        >
          <InstagramBrandIcon className="w-[18px] h-[18px]" />
        </a>

        {links.facebookPage && (
          <a
            href={links.facebookPage}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Hai Duc Buddhist Pagoda on Facebook"
            title="Facebook — Hai Duc Buddhist Pagoda"
            className={iconButtonClass}
          >
            <FacebookBrandIcon className="w-[18px] h-[18px]" />
          </a>
        )}

        {includePhone && (
          <a
            href={phone.href}
            aria-label={`Call Hai Duc Buddhist Pagoda at ${phone.display}`}
            title={`Call ${phone.display}`}
            className={iconButtonClass}
          >
            <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
          </a>
        )}

        {verifiedEmail && (
          <a
            href={`mailto:${verifiedEmail}`}
            aria-label={`Email Hai Duc Buddhist Pagoda at ${verifiedEmail}`}
            title={`Email ${verifiedEmail}`}
            className={iconButtonClass}
          >
            <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
          </a>
        )}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {includeDirections && (
        <a
          href={links.googleMapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          title="Open turn-by-turn directions in Google Maps"
          className={primaryLabeledClass}
        >
          <GoogleMapsBrandIcon className="w-4 h-4 shrink-0" />
          <span>Get Directions</span>
        </a>
      )}

      <a
        href={links.googleMapsListing}
        target="_blank"
        rel="noopener noreferrer"
        title="View Hai Duc Buddhist Pagoda on Google Maps"
        className={labeledButtonClass}
      >
        <MapPin className="w-4 h-4 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
        <span>Google Maps</span>
      </a>

      <a
        href={links.instagramLocation}
        target="_blank"
        rel="noopener noreferrer"
        title="View Hai Duc Buddhist Pagoda on Instagram"
        className={labeledButtonClass}
      >
        <InstagramBrandIcon className="w-4 h-4 shrink-0 text-[var(--accent-gold)]" />
        <span>Instagram</span>
      </a>

      {links.facebookPage && (
        <a
          href={links.facebookPage}
          target="_blank"
          rel="noopener noreferrer"
          title="View Hai Duc Buddhist Pagoda on Facebook"
          className={labeledButtonClass}
        >
          <FacebookBrandIcon className="w-4 h-4 shrink-0 text-[var(--accent-gold)]" />
          <span>Facebook</span>
        </a>
      )}

      {includePhone && (
        <a
          href={phone.href}
          title={`Call ${phone.display}`}
          className={`${labeledButtonClass} tabular-nums`}
        >
          <Phone className="w-4 h-4 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
          <span>{phone.display}</span>
        </a>
      )}

      {verifiedEmail && (
        <a
          href={`mailto:${verifiedEmail}`}
          title={`Email ${verifiedEmail}`}
          className={labeledButtonClass}
        >
          <Mail className="w-4 h-4 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
          <span>Email</span>
        </a>
      )}
    </div>
  );
}

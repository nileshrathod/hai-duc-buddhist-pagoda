import {ExternalLink, Globe, Mail, MapPin, Phone} from 'lucide-react';
import {useSiteData} from '../context/SiteDataContext';
import type {ContactLinkType, LinkPlacement} from '../types/cms';
import {
  FacebookBrandIcon,
  GoogleMapsBrandIcon,
  InstagramBrandIcon,
  YouTubeBrandIcon,
} from './BrandIcons';

interface SocialLocationLinksProps {
  /** 'icons' displays compact accessible icon buttons; 'labeled' pairs each icon with a readable label */
  variant?: 'icons' | 'labeled';
  placement?: LinkPlacement;
  includePhone?: boolean;
  includeDirections?: boolean;
  className?: string;
}

function renderLinkIcon(type: ContactLinkType, className: string) {
  switch (type) {
    case 'google-maps-directions':
    case 'google-maps':
      return <GoogleMapsBrandIcon className={className} />;
    case 'instagram':
      return <InstagramBrandIcon className={className} />;
    case 'facebook':
      return <FacebookBrandIcon className={className} />;
    case 'youtube':
      return <YouTubeBrandIcon className={className} />;
    case 'phone':
      return <Phone className={className} aria-hidden="true" />;
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
    case 'address':
      return <MapPin className={className} aria-hidden="true" />;
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}

export function SocialLocationLinks({
  variant = 'labeled',
  placement = 'footer',
  includePhone = false,
  includeDirections = true,
  className = '',
}: SocialLocationLinksProps) {
  const {contactSocialLinks} = useSiteData();

  const visibleLinks = contactSocialLinks.filter((item) => {
    if (!item.enabled || !item.url.trim()) return false;
    if (!item.placements.includes(placement)) return false;
    if (item.type === 'phone' && !includePhone && placement !== 'header') return false;
    if (item.type === 'google-maps-directions' && !includeDirections) return false;
    return true;
  });

  if (visibleLinks.length === 0) return null;

  const iconButtonClass =
    'inline-flex items-center justify-center min-h-[42px] min-w-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors duration-200';

  const labeledButtonClass =
    'inline-flex items-center gap-2 min-h-[42px] px-3.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors duration-200 whitespace-nowrap';

  const primaryLabeledClass =
    'inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-white text-xs sm:text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors duration-200 whitespace-nowrap';

  const isExternal = (url: string) => url.startsWith('http://') || url.startsWith('https://');

  if (variant === 'icons') {
    return (
      <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
        {visibleLinks.map((item) => {
          const ext = isExternal(item.url);
          return (
            <a
              key={item.id}
              href={item.url}
              target={ext ? '_blank' : undefined}
              rel={ext ? 'noopener noreferrer' : undefined}
              aria-label={`${item.label}${item.value ? ` — ${item.value}` : ''}`}
              title={item.label}
              className={iconButtonClass}
            >
              {renderLinkIcon(item.type, 'w-[18px] h-[18px]')}
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {visibleLinks.map((item) => {
        const ext = isExternal(item.url);
        const isPrimary = item.type === 'google-maps-directions';
        return (
          <a
            key={item.id}
            href={item.url}
            target={ext ? '_blank' : undefined}
            rel={ext ? 'noopener noreferrer' : undefined}
            title={item.value || item.label}
            className={`${isPrimary ? primaryLabeledClass : labeledButtonClass} ${
              item.type === 'phone' ? 'tabular-nums' : ''
            }`}
          >
            {renderLinkIcon(
              item.type,
              `w-4 h-4 shrink-0 ${isPrimary ? 'text-white' : 'text-[var(--accent-gold)]'}`
            )}
            <span>{item.label}</span>
            {ext && !isPrimary && item.type === 'other' && (
              <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
            )}
          </a>
        );
      })}
    </div>
  );
}

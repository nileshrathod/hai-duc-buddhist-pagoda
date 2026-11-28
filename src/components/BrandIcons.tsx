interface BrandIconProps {
  className?: string;
}

/**
 * Recognizable Instagram camera emblem.
 */
export function InstagramBrandIcon({className = 'w-4 h-4'}: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2.25"
        y="2.25"
        width="19.5"
        height="19.5"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="12" cy="12" r="4.4" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

/**
 * Recognizable Facebook 'f' emblem (used only when an official verified page exists).
 */
export function FacebookBrandIcon({className = 'w-4 h-4'}: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.65 21.5v-8.4h2.82l.42-3.27h-3.24V7.74c0-.95.26-1.6 1.62-1.6h1.73V3.22c-.3-.04-1.33-.13-2.52-.13-2.49 0-4.2 1.52-4.2 4.32v2.42H7.45v3.27h2.83v8.4h3.37Z" />
    </svg>
  );
}

/**
 * Recognizable Google Maps pin mark with authentic segmented geometry.
 */
export function GoogleMapsBrandIcon({className = 'w-4 h-4'}: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.25C7.99 2.25 4.75 5.49 4.75 9.5C4.75 14.37 10.61 20.43 11.49 21.31C11.77 21.59 12.23 21.59 12.51 21.31C13.39 20.43 19.25 14.37 19.25 9.5C19.25 5.49 16.01 2.25 12 2.25Z"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.5" r="2.75" fill="currentColor" />
    </svg>
  );
}

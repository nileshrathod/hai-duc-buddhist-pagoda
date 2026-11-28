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

/**
 * Recognizable YouTube brand emblem.
 */
export function YouTubeBrandIcon({className = 'w-4 h-4'}: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M10 15L15.19 12L10 9V15Z" fill="currentColor" />
    </svg>
  );
}

interface PagodaLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function PagodaLogo({className = '', showWordmark = true}: PagodaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 min-w-0 max-w-full ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-7 h-7 sm:w-[34px] sm:h-[34px] shrink-0"
      >
        <circle
          cx="32"
          cy="32"
          r="30"
          stroke="var(--accent-gold)"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        <path d="M32 9L28.5 16H35.5L32 9Z" fill="var(--accent-gold)" />
        <path
          d="M21 23C25 22 28.5 20.2 32 17.5C35.5 20.2 39 22 43 23L40.5 26H23.5L21 23Z"
          fill="var(--accent-gold)"
        />
        <path
          d="M15.5 33C21.5 31.8 27 29.5 32 26.5C37 29.5 42.5 31.8 48.5 33L45 36.5H19L15.5 33Z"
          fill="var(--accent-gold)"
        />
        <path
          d="M25 36.5H39V40H25V36.5Z"
          fill="var(--text-primary)"
          fillOpacity="0.82"
        />
        <path
          d="M32 42.5C27.8 46.2 21.8 47.5 16.5 45.2C19.6 50.6 25.4 53.5 32 53.5C38.6 53.5 44.4 50.6 47.5 45.2C42.2 47.5 36.2 46.2 32 42.5Z"
          fill="var(--accent-gold)"
          fillOpacity="0.9"
        />
      </svg>
      {showWordmark && (
        <span
          className="font-serif text-[1.05rem] min-[380px]:text-[1.15rem] sm:text-[1.35rem] font-semibold tracking-tight truncate"
          style={{color: 'var(--text-primary)'}}
        >
          Hai Duc Buddhist Pagoda
        </span>
      )}
    </span>
  );
}

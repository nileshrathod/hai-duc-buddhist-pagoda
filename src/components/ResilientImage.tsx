import {useEffect, useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  decoding = 'async',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center bg-[var(--bg-elevated)] text-[var(--text-secondary)] ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-70"
        >
          <path
            d="M32 16C26 24 20 29 14 29C17 37 24 43 32 43C40 43 47 37 50 29C44 29 38 24 32 16Z"
            stroke="var(--accent-gold)"
            strokeWidth="2"
          />
          <circle cx="32" cy="31" r="4" fill="var(--accent-gold)" fillOpacity="0.6" />
        </svg>
        <span className="font-serif text-base text-[var(--text-primary)]">
          {fallbackTitle || 'Hai Duc Buddhist Pagoda'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

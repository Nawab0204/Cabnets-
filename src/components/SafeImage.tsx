import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'Devine Timberworks',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAE6DE] text-[#77736C] p-6 text-center ${className}`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="mb-2 text-[#76563F]/60"
        >
          <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.2" />
          <line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" strokeWidth="1.2" />
          <line x1="15" y1="3" x2="15" y2="21" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-serif text-base text-[#242522]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

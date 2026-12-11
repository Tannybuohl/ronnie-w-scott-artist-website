import { useState } from 'react';
import { Music2 } from 'lucide-react';
import { refreshScrollTriggers } from '../hooks/useGsapReveal';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  gsapRole?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  gsapRole,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container text-light-on-surface-variant p-6 text-center ${className}`}
      >
        <Music2 className="w-8 h-8 text-light-primary opacity-75" aria-hidden="true" />
        <span className="font-headline text-headline-sm text-light-on-surface">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      data-gsap={gsapRole}
      onLoad={() => refreshScrollTriggers()}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

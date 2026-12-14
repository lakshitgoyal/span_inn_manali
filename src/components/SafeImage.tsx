import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  placeholderLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
  placeholderLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-pine-900 via-pine-800 to-slate-800 text-white/90 p-6 text-center ${className}`}
      >
        <Mountain className="w-8 h-8 mb-3 text-saffron-500" aria-hidden="true" />
        <span className="font-serif text-sm font-medium">Span Inn &amp; Suites, Manali</span>
        <span className="text-xs text-white/70 mt-1 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-pine-950/10">
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
      {placeholderLabel && (
        <span className="pointer-events-none absolute bottom-2.5 right-3 text-[11px] font-medium tracking-wide text-white/90 bg-slate-950/60 backdrop-blur-[2px] px-2 py-0.5 rounded">
          {placeholderLabel}
        </span>
      )}
    </div>
  );
}

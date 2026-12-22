import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Raras Clinic',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#181A19] text-[#A8B0AB] p-4 text-center ${className}`}
      >
        <span className="font-display text-2xl tracking-tight text-[#F4F3F0]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}

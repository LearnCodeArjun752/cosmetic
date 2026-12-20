import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container via-blush-pink/50 to-light-surface-container-high text-light-primary p-4 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 mb-2 text-rose-gold" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-title-md tracking-wider uppercase text-light-primary">
          {fallbackLabel || 'Zariya Beauty'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

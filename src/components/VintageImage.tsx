import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface VintageImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
  vintage?: boolean;
}

export function VintageImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  objectPosition = 'object-center',
  vintage = true,
}: VintageImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#3E151E] text-[#F2E6CE]/85 px-4 text-center ${className}`}
      >
        <Coffee className="w-6 h-6 text-[#B18A50]" strokeWidth={1.5} />
        <span className="font-display text-sm tracking-wide">1989 Cafe</span>
        <span className="text-xs text-[#F2E6CE]/65 max-w-[20ch] leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${vintage ? 'photo-vintage' : ''} ${objectPosition} ${className}`}
    />
  );
}

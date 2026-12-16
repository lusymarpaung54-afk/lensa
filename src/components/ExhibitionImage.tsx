import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ExhibitionImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function ExhibitionImage({
  src,
  alt,
  title,
  className = '',
}: ExhibitionImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-neutral-100 text-neutral-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Camera className="w-7 h-7 mb-2 text-neutral-400" strokeWidth={1.5} />
        <span className="font-serif text-lg text-neutral-700">{title}</span>
        <span className="text-xs text-neutral-400 mt-1">
          Arsip visual sedang dimuat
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
}

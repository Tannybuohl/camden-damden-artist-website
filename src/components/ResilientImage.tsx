import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  variant: 'portrait' | 'album';
  className?: string;
}

export function ResilientImage({ src, alt, variant, className = '' }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (variant === 'album') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`bg-[#191614] text-[#F3EAD8] flex flex-col items-center justify-between p-6 select-none ${className}`}
        >
          <span className="font-label text-label-sm tracking-[0.22em] uppercase text-[#D9A441]">
            TRINITY ARCHIVE · MISSOULA, MT
          </span>
          <svg
            viewBox="0 0 180 180"
            className="w-40 h-40 text-[#F3EAD8]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="90" cy="90" r="82" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.25" />
            <path
              d="M90 36C64 36 46 52 46 70C46 82 58 88 74 90C80 91 83 96 83 104V136H97V104C97 96 100 91 106 90C122 88 134 82 134 70C134 52 116 36 90 36Z"
              fill="currentColor"
              fillOpacity="0.88"
            />
            <ellipse cx="90" cy="140" rx="46" ry="6" fill="currentColor" fillOpacity="0.4" />
            <ellipse cx="90" cy="108" rx="28" ry="4" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6" />
          </svg>
          <div className="text-center">
            <p className="font-headline text-headline-sm tracking-wide uppercase">HEARTS IN MISSOULA</p>
            <p className="font-label text-label-sm text-[#CEC6B5] mt-1">16 APR 2022 · 12 TRACKS</p>
          </div>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-[#3A281A] text-[#F3EAD8] flex flex-col items-center justify-between p-6 select-none ${className}`}
      >
        <span className="font-label text-label-sm tracking-widest uppercase text-[#D9A441]">
          @qu33n_alienator
        </span>
        <svg
          viewBox="0 0 160 160"
          className="w-36 h-36 text-[#F3EAD8]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="20" y="20" width="120" height="120" rx="60" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.35" />
          <circle cx="80" cy="64" r="22" fill="currentColor" fillOpacity="0.85" />
          <path d="M44 126C44 104 60 92 80 92C100 92 116 104 116 126" fill="currentColor" fillOpacity="0.85" />
        </svg>
        <div className="text-center">
          <p className="font-headline text-headline-sm">camden damden</p>
          <p className="font-label text-label-sm text-[#CEC6B5] mt-1">Missoula, MT · Since Jan 2018</p>
        </div>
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

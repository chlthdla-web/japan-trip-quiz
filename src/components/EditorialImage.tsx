import { Compass } from 'lucide-react';
import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  cityLabel?: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  cityLabel,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/3]',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 flex flex-col ${className}`}>
      <div
        className={`relative w-full overflow-hidden border border-[#E3DDD2] bg-[#EFECE5] ${aspectClassName} ${imgClassName}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2EFE9] to-[#E5DFD3] p-8 text-center">
            <Compass className="mb-3 h-7 w-7 text-[#686259]" strokeWidth={1.5} />
            <p className="font-editorial text-xl font-semibold text-[#1C1917]">
              {cityLabel || '일본 도시 아카이브'}
            </p>
            <p className="mt-1 text-xs text-[#686259]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#686259] italic font-serif">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

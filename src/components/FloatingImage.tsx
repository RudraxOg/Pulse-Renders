import React from 'react';

interface FloatingImageProps {
  src: string;
  alt: string;
  /** Extra Tailwind classes for the outer container (e.g., rotation, margins) */
  containerClassName?: string;
  /** Tailwind class for the aspect ratio (e.g., 'aspect-[16/9]', 'aspect-square') */
  aspectRatioClassName?: string;
}

export const FloatingImage: React.FC<FloatingImageProps> = ({
  src,
  alt,
  containerClassName = '',
  aspectRatioClassName = 'aspect-square',
}) => {
  return (
    <div
      className={`glass-panel p-3 rounded-[2.5rem] floating-layer ${containerClassName}`}
    >
      <div className={`rounded-[2rem] overflow-hidden ${aspectRatioClassName}`}>
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

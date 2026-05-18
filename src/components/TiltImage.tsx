import React, { useRef, useState, MouseEvent } from 'react';

interface TiltImageProps {
  src: string;
  alt: string;
  /** Wrapper classes for grid positioning and the initial static tilts (e.g., rotate-[-2deg]) */
  wrapperClassName?: string;
  /** Aspect ratio class (e.g., aspect-[16/9] or aspect-square) */
  aspectClassName: string;
}

export const TiltImage: React.FC<TiltImageProps> = ({
  src,
  alt,
  wrapperClassName = '',
  aspectClassName,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // State to hold the dynamic inline transform style
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  
  // State to control smooth resetting vs immediate tracking
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    
    // Calculate cursor position relative to the card's dimensions
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Adjust this multiplier to make the tilt more or less extreme
    const maxTilt = 8; 
    
    // Calculate rotation: negative/positive based on cursor distance from center
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    );
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smoothly snap back to flat when the mouse leaves
    setTransformStyle(
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    );
  };

  return (
    <div className={wrapperClassName}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: transformStyle,
          // Use a snappy bezier curve when leaving, but linear tracking while moving
          transition: isHovered 
            ? 'transform 0.1s linear' 
            : 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
          willChange: 'transform',
        }}
        // Using your exact glass-panel CSS combined with Tailwind
        className="glass-panel p-3 rounded-[2.5rem] w-full cursor-pointer transition-colors duration-500 hover:bg-[#0A0A0A]/80 hover:border-[#FF6600]/60 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)]"
      >
        <div className={`rounded-[2rem] overflow-hidden pointer-events-none ${aspectClassName}`}>
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

import React from 'react';

interface EditorialSplitProps {
  theme: 'light' | 'dark';
  variant?: 'dominant-left' | 'dominant-right' | 'equal';
  childrenLeft: React.ReactNode;
  childrenRight: React.ReactNode;
  bgImageLeft?: string;
  bgImageRight?: string;
  overlayLeft?: number;
  overlayRight?: number;
  className?: string;
}

export const EditorialSplit: React.FC<EditorialSplitProps> = ({
  theme,
  variant = 'equal',
  childrenLeft,
  childrenRight,
  bgImageLeft,
  bgImageRight,
  overlayLeft = 0.1,
  overlayRight = 0.1,
  className,
}) => {
  const isLight = theme === 'light';

  const leftVariant =
    variant === 'dominant-left'
      ? 'lg:col-span-8'
      : variant === 'dominant-right'
        ? 'lg:col-span-4'
        : 'lg:col-span-6';

  const rightVariant =
    variant === 'dominant-left'
      ? 'lg:col-span-4'
      : variant === 'dominant-right'
        ? 'lg:col-span-8'
        : 'lg:col-span-6';

  return (
    <section className={`relative w-full overflow-hidden ${className}`}>
      {bgImageLeft && (
        <div
          className="absolute inset-0 pointer-events-none select-none"
          style={{
            backgroundImage: `url(${bgImageLeft})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: overlayLeft,
          }}
        />
      )}
      {bgImageRight && (
        <div
          className="absolute inset-0 pointer-events-none select-none"
          style={{
            backgroundImage: `url(${bgImageRight})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: overlayRight,
          }}
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
        <div className={`lg:${leftVariant} sm:col-span-full ${isLight ? 'text-ls-navy' : 'text-white'} relative z-10`}
          style={{ paddingBlock: 'clamp(4.25rem, 7.5vw, 7rem)' }}
        >
          {childrenLeft}
        </div>
        <div className={`lg:${rightVariant} sm:col-span-full ${isLight ? 'text-ls-navy' : 'text-white'} relative z-10`}
          style={{ paddingBlock: 'clamp(4.25rem, 7.5vw, 7rem)' }}
        >
          {childrenRight}
        </div>
      </div>
    </section>
  );
};

export default EditorialSplit;

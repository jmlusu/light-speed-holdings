import React from 'react';

interface BigImageSectionProps {
  src: string;
  alt: string;
  caption?: string;
  theme: 'light' | 'dark';
  height?: string;
  cinematic?: boolean;
  /**
   * How the image fills its box. `cover` crops to fill (default);
   * `contain` shows the whole image and letterboxes the remainder.
   */
  objectFit?: 'cover' | 'contain';
}

export const BigImageSection: React.FC<BigImageSectionProps> = ({
  src,
  alt,
  caption,
  theme,
  height = 'h-[52vh] sm:h-[60vh] lg:h-[68vh]',
  cinematic = false,
  objectFit = 'cover',
}) => {
  const isLight = theme === 'light';
  return (
    <section
      data-bleed="true"
      className={`relative w-full overflow-hidden ${
        cinematic ? 'h-[68vh] sm:h-[78vh] lg:h-[88vh]' : height
      } ${objectFit === 'contain' ? (isLight ? 'bg-ls-grey-light' : 'bg-ls-navy-dark') : ''}`}
      aria-label={alt}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`absolute inset-0 w-full h-full ${
          objectFit === 'contain'
            ? 'object-contain'
            : `object-cover ${cinematic ? 'object-[center_45%]' : 'object-center'}`
        }`}
      />
      <div
        className={`absolute inset-0 ${
          cinematic
            ? isLight
              ? 'bg-gradient-to-b from-[#F2F2F2]/45 via-transparent to-[#F2F2F2]/85'
              : 'bg-gradient-to-b from-[#070A40]/45 via-transparent to-[#0A0D14]/90'
            : isLight
              ? 'bg-gradient-to-t from-[#F7F8F9]/70 via-transparent to-transparent'
              : 'bg-gradient-to-t from-[#0A0D14]/75 via-transparent to-transparent'
        }`}
        aria-hidden="true"
      />
      {caption && (
        <div
          className={`absolute z-10 right-6 left-6 ${
            cinematic
              ? 'bottom-10 lg:bottom-14 lg:left-12 lg:right-12 max-w-3xl'
              : 'bottom-6 max-w-3xl'
          }`}
        >
          <p
            className={`${
              cinematic
                ? 'border-l-2 pl-5 sm:pl-6 text-lg sm:text-2xl font-semibold tracking-tight leading-snug'
                : 'text-sm sm:text-base font-medium'
            } ${
              cinematic
                ? isLight
                  ? 'border-ls-red text-ls-navy'
                  : 'border-ls-red text-white'
                : isLight
                  ? 'text-ls-navy'
                  : 'text-white'
            }`}
          >
            {caption}
          </p>
        </div>
      )}
    </section>
  );
};

export default BigImageSection;

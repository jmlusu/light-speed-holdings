import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageCarouselProps {
  images: { src: string; alt: string; caption?: string }[];
  theme: 'light' | 'dark';
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({ images, theme }) => {
  const [index, setIndex] = useState(0);
  const isLight = theme === 'light';
  const current = images[index];
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <section
      className="relative w-full overflow-hidden h-[44vh] sm:h-[52vh] lg:h-[60vh]"
      aria-label="Image carousel"
    >
      <img
        src={current.src}
        alt={current.alt}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 motion-reduce:transition-none"
      />
      <div
        className={`absolute inset-0 ${
          isLight
            ? 'bg-gradient-to-t from-[#F7F8F9]/80 via-[#F7F8F9]/10 to-transparent'
            : 'bg-gradient-to-t from-[#0A0D14]/85 via-[#0A0D14]/15 to-transparent'
        }`}
        aria-hidden="true"
      />
      {current.caption && (
        <div className="absolute bottom-10 left-6 right-6 z-10 max-w-3xl sm:bottom-12 lg:bottom-14 lg:left-12 lg:right-12">
          <p
            className={`border-l-2 pl-5 text-base sm:text-2xl font-semibold tracking-tight leading-snug sm:pl-6 border-ls-red ${
              isLight ? 'text-ls-navy' : 'text-white'
            }`}
          >
            {current.caption}
          </p>
        </div>
      )}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous image"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-ls-navy/30 p-2.5 text-ls-white transition-colors hover:bg-ls-navy/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ls-cyan focus-visible:outline-offset-2 sm:left-8"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next image"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-ls-navy/30 p-2.5 text-ls-white transition-colors hover:bg-ls-navy/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ls-cyan focus-visible:outline-offset-2 sm:right-8"
      >
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>
      <div className="absolute bottom-5 right-6 z-20 flex items-center gap-2 sm:right-8 lg:right-12">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to image ${i + 1}`}
            className={`h-1 w-6 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ls-cyan focus-visible:outline-offset-2 ${
              i === index ? 'bg-ls-white' : 'bg-ls-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default ImageCarousel;

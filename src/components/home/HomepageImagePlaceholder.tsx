import React, { useEffect, useState } from 'react';
import { ImagePlaceholder } from './sections/ImagePlaceholder';

interface HomepageImagePlaceholderProps {
  /** Vite-resolved image URL. Leave undefined to show the designed placeholder. */
  src?: string;
  alt: string;
  /** CSS aspect ratio, e.g. "16 / 9". Reserves the slot before the image loads. */
  ratio: string;
  /** Placeholder title and accessible image-slot identifier. */
  label: string;
  /** What the replacement image must show. */
  description: string;
  tone?: 'dark' | 'light';
  className?: string;
  imageClassName?: string;
  loading?: 'eager' | 'lazy';
  width?: number;
  height?: number;
  sizes?: string;
}

/**
 * One replaceable editorial image slot for the homepage.
 *
 * - An integrated image fills a frame whose aspect ratio is reserved up front,
 *   so there is no layout shift while the file loads.
 * - A missing source, or a failed load, resolves to the designed placeholder
 *   plate instead of a broken image.
 * - Swap the `src` (ideally by editing the central homepage content registry)
 *   without touching the carousel layout.
 */
export const HomepageImagePlaceholder: React.FC<HomepageImagePlaceholderProps> = ({
  src,
  alt,
  ratio,
  label,
  description,
  tone = 'dark',
  className = '',
  imageClassName = '',
  loading = 'lazy',
  width,
  height,
  sizes,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <ImagePlaceholder
        ratio={ratio}
        label={label}
        description={description}
        tone={tone}
        className={className}
      />
    );
  }

  return (
    <div className={`hpx-media ${className}`} style={{ aspectRatio: ratio }}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={loading}
        decoding="async"
        draggable={false}
        className={imageClassName}
        onError={() => setFailed(true)}
      />
    </div>
  );
};

export default HomepageImagePlaceholder;

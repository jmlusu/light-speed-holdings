import React from 'react';

import type { HaomtgvImage } from './media';

interface VisualProps {
  image: HaomtgvImage;
  /** Stable identifier rendered on the frame for replacement/debugging. */
  slot: string;
  className?: string;
  /** Optional caption rendered beneath the frame. */
  caption?: string;
  /** Small technical annotation rendered in the frame's lower corner. */
  annotation?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Architectural image frame for the HAOMTGV page.
 *
 * Reserves the asset's aspect ratio before it loads so the editorial grid never
 * shifts, and forces square corners — the brand does not use rounded cards.
 */
export const Visual: React.FC<VisualProps> = ({
  image,
  slot,
  className = '',
  caption,
  annotation,
  loading = 'lazy',
  fetchPriority,
}) => {
  return (
    <figure className={`hgv-visual ${className}`.trim()} data-visual-slot={slot}>
      <div className="hgv-visual-frame" style={{ aspectRatio: image.ratio ?? `${image.width} / ${image.height}` }}>
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={loading}
          decoding="async"
          {...(fetchPriority ? { fetchpriority: fetchPriority } : {})}
        />
        {annotation && (
          <span className="hgv-visual-annotation" aria-hidden="true">
            {annotation}
          </span>
        )}
      </div>
      {caption && <figcaption className="hgv-visual-caption">{caption}</figcaption>}
    </figure>
  );
};

export default Visual;

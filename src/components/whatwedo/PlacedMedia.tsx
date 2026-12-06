import React from 'react';

export type MediaTone = 'light' | 'dark';

interface PlacedMediaProps {
  /** Stable semantic identifier, e.g. "ai-company-builder". */
  slot: string;
  /** CSS aspect ratio, e.g. "16 / 10". Reserves the final asset's shape. */
  ratio: string;
  /** What the final image must show, so it can be replaced without guesswork. */
  subject: string;
  tone: MediaTone;
  className?: string;
  /** Optional caption rendered beneath the plate. */
  caption?: string;
}

/**
 * Deliberate image slot for the What We Do page.
 *
 * Renders as a designed plate rather than a broken image, reserves the exact
 * aspect ratio of the final asset, and carries a stable `data-image-slot`
 * identifier. Replace it with a <picture>/<img> of the same ratio when the
 * final asset is approved — no layout restructuring required.
 */
export const PlacedMedia: React.FC<PlacedMediaProps> = ({
  slot,
  ratio,
  subject,
  tone,
  className = '',
  caption,
}) => (
  <figure className={`wwd-media-block ${className}`}>
    <div
      className={`wwd-media wwd-media--${tone}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`Image placeholder for ${subject}`}
      data-image-slot={slot}
    >
      <span className="wwd-media-ratio" aria-hidden="true">
        {ratio.replace(/\s*\/\s*/, ':')}
      </span>
      <div className="wwd-media-body">
        <span className="wwd-media-kicker">Image placeholder</span>
        <span className="wwd-media-slot">{slot}</span>
        <p className="wwd-media-subject">{subject}</p>
      </div>
    </div>
    {caption && <figcaption className="wwd-media-caption">{caption}</figcaption>}
  </figure>
);

export default PlacedMedia;

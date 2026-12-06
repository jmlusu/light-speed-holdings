import React from 'react';

export type MediaTone = 'light' | 'dark';

export interface PlacedImage {
  /** Vite-resolved asset URL. */
  src: string;
  /** Meaningful alternative text describing the image, not the slot. */
  alt: string;
  /** Intrinsic dimensions, recorded so the browser can decode at the right size. */
  width?: number;
  height?: number;
  /** CSS object-position for deliberate cropping inside the reserved frame. */
  objectPosition?: string;
  /** Frame aspect ratio for this image, e.g. "16 / 9". Overrides the slot ratio. */
  ratio?: string;
}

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
  /** Approved asset. Omit to render the designed placeholder plate. */
  image?: PlacedImage;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Deliberate image slot for the What We Do page.
 *
 * With an approved `image`, renders a normal <img> inside an aspect-ratio
 * frame. Without one, renders a designed plate rather than a broken image.
 * Both states reserve the exact final aspect ratio and carry a stable
 * `data-image-slot` identifier, so an asset can be replaced without any layout
 * restructuring.
 */
export const PlacedMedia: React.FC<PlacedMediaProps> = ({
  slot,
  ratio,
  subject,
  tone,
  className = '',
  caption,
  image,
  loading = 'lazy',
  fetchPriority,
}) => {
  // React 18 does not map the camelCase `fetchPriority` prop; pass the
  // lowercase HTML attribute so the browser actually sees it.
  const priorityProps = fetchPriority ? { fetchpriority: fetchPriority } : {};
  const frameRatio = image?.ratio ?? ratio;

  return (
    <figure className={`wwd-media-block ${className}`}>
      <div
        className={`wwd-media ${image ? 'wwd-media--image' : `wwd-media--${tone}`}`}
        style={{ aspectRatio: frameRatio }}
        data-image-slot={slot}
        {...(image ? {} : { role: 'img', 'aria-label': `Image placeholder for ${subject}` })}
      >
        {image ? (
          <img
            className="wwd-media-img"
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={loading}
            decoding="async"
            {...priorityProps}
            style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
          />
        ) : (
          <>
            <span className="wwd-media-ratio" aria-hidden="true">
              {ratio.replace(/\s*\/\s*/, ':')}
            </span>
            <div className="wwd-media-body">
              <span className="wwd-media-kicker">Image placeholder</span>
              <span className="wwd-media-slot">{slot}</span>
              <p className="wwd-media-subject">{subject}</p>
            </div>
          </>
        )}
      </div>
      {caption && <figcaption className="wwd-media-caption">{caption}</figcaption>}
    </figure>
  );
};

export default PlacedMedia;

import React from 'react';

export type PharosMediaTone = 'light' | 'dark';

interface PharosImageProps {
  /** Stable semantic identifier used by `[data-image-slot]`. */
  slot: string;
  /** CSS aspect ratio, e.g. "21 / 9". Reserved even before artwork exists. */
  ratio: string;
  /** What the final image must show, so it can be commissioned/replaced. */
  subject: string;
  tone: PharosMediaTone;
  /**
   * When supplied (typically a static Vite asset import), a real image is
   * rendered with `object-fit: cover`. Omit it to show the designed plate.
   */
  src?: string;
  alt?: string;
  /** Short label shown on the placeholder plate, e.g. "PHAROS HERO". */
  label?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  /** CSS `object-position` used to protect the focal point while cropping. */
  objectPosition?: string;
  /** Optional editorial caption rendered over the image's lower edge. */
  caption?: React.ReactNode;
}

/**
 * Responsive editorial image slot for Pharos.
 *
 * The frame reserves its final aspect ratio to prevent layout shift. With no
 * `src` it renders a designed, labelled plate instead of a broken image; with a
 * `src` it renders a normal <img> with cover cropping. To integrate final
 * artwork, pass a statically imported asset as `src` and the required `alt`.
 */
export const PharosImage: React.FC<PharosImageProps> = ({
  slot,
  ratio,
  subject,
  tone,
  src,
  alt,
  label,
  className = '',
  loading = 'lazy',
  objectPosition,
  caption,
}) => {
  const readableRatio = ratio.replace(/\s*\/\s*/, ':');

  return (
    <figure
      className={`ph-media ${className}`}
      style={{ aspectRatio: ratio }}
      data-image-slot={slot}
    >
      {src ? (
        <img
          className="ph-media-img"
          src={src}
          alt={alt ?? ''}
          loading={loading}
          decoding="async"
          style={objectPosition ? { objectPosition } : undefined}
        />
      ) : (
        <div
          className={`ph-media-plate ph-media-plate--${tone}`}
          role="img"
          aria-label={`Image placeholder: ${subject}`}
        >
          <span className="ph-media-ratio" aria-hidden="true">
            {readableRatio}
          </span>
          <div className="ph-media-body">
            <span className="ph-media-kicker">{label ?? 'Image placeholder'}</span>
            <span className="ph-media-slot">{slot}</span>
            <p className="ph-media-subject">{subject}</p>
          </div>
        </div>
      )}
      {caption ? <figcaption className="ph-media-caption">{caption}</figcaption> : null}
    </figure>
  );
};

export default PharosImage;

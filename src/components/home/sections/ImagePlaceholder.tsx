import React from 'react';

interface ImagePlaceholderProps {
  /** CSS aspect ratio, e.g. "4 / 5". Keeps the reserved image area honest. */
  ratio: string;
  label: string;
  /** What the final image must show, so it can be replaced without guesswork. */
  description: string;
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Deliberate image slot for the homepage. Renders as a designed plate, not a
 * broken image, and reserves the exact aspect ratio the final photograph needs.
 * Replace by swapping this element for a <picture>/<img> of the same ratio.
 */
export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  ratio,
  label,
  description,
  tone = 'dark',
  className = '',
}) => (
  <div
    className={`hp-placeholder ${tone === 'light' ? 'hp-placeholder--light' : ''} ${className}`}
    style={{ aspectRatio: ratio }}
    role="img"
    aria-label={`${label}. ${description}`}
    data-image-slot={label}
  >
    <span className="hp-placeholder-ratio">{ratio.replace(' / ', ':')}</span>
    <div className="hp-placeholder-inner">
      <span className="hp-kicker hp-cyan">Image placeholder</span>
      <p className="hp-placeholder-label">{label}</p>
      <p className="hp-placeholder-desc">{description}</p>
    </div>
  </div>
);

export default ImagePlaceholder;

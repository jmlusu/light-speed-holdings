import React from 'react';

/**
 * Dedicated, replaceable image component for the Who We Are section.
 *
 * Renders a designed placeholder plate that maintains aspect ratio and
 * provides a deliberate visual treatment even when no image source is
 * supplied. The `data-image-slot` attribute identifies the slot for
 * asset replacement.
 *
 * To replace the image, swap this element for an `<img>` or `<picture>`
 * with the same aspect ratio and the `data-image-slot="who-we-are-primary"`
 * attribute preserved (or updated) on the replacement element.
 */
export const WhoWeAreMedia: React.FC<{
  src?: string;
  alt?: string;
  className?: string;
  ratio?: string;
}> = ({
  src,
  alt = 'LightSpeed Holdings AI-native operating model',
  className = '',
  ratio = '4 / 5',
}) => {
  const mediaClassName = `who-we-are-media ${className}`.trim();
  const aspectRatio = ratio.includes('/') ? ratio : '4 / 5';
  return (
    <div
      className={mediaClassName}
      data-image-slot="who-we-are-primary"
      style={{ aspectRatio: aspectRatio }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
        />
      ) : (
        <div className="who-we-are-media-placeholder">
          <span>IMAGE PLACEHOLDER</span>
          <span>Who We Are / Primary Visual</span>
        </div>
      )}
    </div>
  );
};

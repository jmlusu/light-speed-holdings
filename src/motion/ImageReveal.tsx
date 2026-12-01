import React, { ImgHTMLAttributes } from 'react';
import { Reveal } from './Reveal';

export interface ImageRevealProps extends ImgHTMLAttributes<HTMLImageElement> {
  variant?: 'mask' | 'scale' | 'wipe' | 'wipe-v' | 'blur' | 'circle' | 'curtain' | 'diagonal';
  wrapperClassName?: string;
}

export const ImageReveal: React.FC<ImageRevealProps> = ({ variant = 'mask', wrapperClassName = '', className = '', ...imgProps }) => {
  const v = variant === 'mask' ? 'img-mask' : variant === 'scale' ? 'scale' : variant === 'wipe' ? 'img-mask' : variant === 'wipe-v' ? 'img-wipe-v' : variant === 'blur' ? 'blur' : variant === 'circle' ? 'circle' : variant === 'curtain' ? 'curtain' : 'diagonal';
  return (
    <Reveal variant={v as any} className={`overflow-hidden ${wrapperClassName}`}>
      <img className={className} loading="lazy" {...imgProps} />
    </Reveal>
  );
};

export default ImageReveal;

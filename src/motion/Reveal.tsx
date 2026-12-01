import React, { ReactNode } from 'react';
import { useReveal } from './useReveal';

export type RevealVariant =
  | 'fade' | 'up' | 'mask-up' | 'mask-down' | 'mask-left' | 'mask-right'
  | 'scale' | 'blur' | 'highlight' | 'underline' | 'stagger' | 'img-mask'
  | 'img-wipe-v' | 'curtain' | 'circle' | 'diagonal' | 'split-left' | 'split-right';

const classMap: Record<RevealVariant, string> = {
  fade: 'ls-fade',
  up: 'ls-reveal',
  'mask-up': 'ls-mask-up',
  'mask-down': 'ls-mask-down',
  'mask-left': 'ls-mask-left',
  'mask-right': 'ls-mask-right',
  scale: 'ls-scale',
  blur: 'ls-blur',
  highlight: 'ls-highlight',
  underline: 'ls-underline',
  stagger: 'ls-stagger',
  'img-mask': 'ls-img-mask',
  'img-wipe-v': 'ls-img-wipe-v',
  curtain: 'ls-curtain',
  circle: 'ls-circle',
  diagonal: 'ls-diagonal',
  'split-left': 'ls-split-left',
  'split-right': 'ls-split-right',
};

export interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
  as?: keyof JSX.IntrinsicElements;
}

export const Reveal: React.FC<RevealProps> = ({ children, variant = 'up', className = '', delay, style, as = 'div' }) => {
  const { ref, visible } = useReveal<HTMLElement>();
  const Tag = as as any;
  const cls = `${classMap[variant]} ${visible ? 'is-visible' : ''} ${className}`.trim();
  const s = delay ? { ...style, transitionDelay: `${delay}ms` } : style;
  return (
    <Tag ref={ref} className={cls} style={s}>
      {children}
    </Tag>
  );
};

export default Reveal;

import React from 'react';
import { useReveal } from './useReveal';

export interface TextRevealProps {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  variant?: 'words' | 'chars' | 'lines';
  stagger?: number;
}

export const TextReveal: React.FC<TextRevealProps> = ({ text, as = 'span', variant = 'words', className = '', stagger = 50 }) => {
  const { ref, visible } = useReveal<HTMLElement>();
  const Tag = as as any;
  const tokens = variant === 'chars' ? text.split('') : text.split(' ');
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {tokens.map((t, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            display: 'inline-block',
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(12px)',
            transition: `opacity 500ms cubic-bezier(0.16,1,0.3,1) ${i * stagger}ms, transform 500ms cubic-bezier(0.16,1,0.3,1) ${i * stagger}ms`,
            whiteSpace: variant === 'chars' ? 'pre' : 'normal',
            marginRight: variant === 'words' ? '0.25em' : undefined,
          }}
        >
          {t}
        </span>
      ))}
    </Tag>
  );
};

export default TextReveal;

import React from 'react';
import { useReveal } from './useReveal';

export interface DrawLineProps {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  color?: string;
}

export const DrawLine: React.FC<DrawLineProps> = ({ className = '', orientation = 'horizontal', color = 'currentColor' }) => {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <div ref={ref as any} className={className}>
      <svg width="100%" height={orientation === 'horizontal' ? 2 : '100%'} preserveAspectRatio="none">
        <line
          x1="0" y1="1" x2="100%" y2="1"
          className={`ls-drawline ${visible ? 'is-visible' : ''}`}
          stroke={color}
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};

export default DrawLine;

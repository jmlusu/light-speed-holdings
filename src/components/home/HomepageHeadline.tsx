import React from 'react';
import { useReveal } from '../../motion/useReveal';

export interface HomepageHeadlineProps {
  /** The full, accessible headline. Words are split for the reveal only. */
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  id?: string;
  className?: string;
  /** Delay between word reveals, in milliseconds. */
  stagger?: number;
}

/**
 * Homepage-scoped word-reveal headline.
 *
 * One IntersectionObserver per headline (through the shared `useReveal`
 * hook), a transform/opacity animation only, and a single accessible name
 * on the host element. The visible words are decorative duplicates, so
 * screen readers read the headline once — and reduced-motion visitors get
 * the final state immediately because `useReveal` resolves visible on mount.
 *
 * This is the text-reveal language shared by the Journey and Closing
 * sections; it deliberately does not add a second global motion engine.
 */
export const HomepageHeadline: React.FC<HomepageHeadlineProps> = ({
  text,
  as = 'h2',
  id,
  className = '',
  stagger = 45,
}) => {
  const { ref, visible } = useReveal<HTMLElement>();
  const Tag = as as any;
  const words = text.split(' ');

  return (
    <Tag
      ref={ref}
      id={id}
      className={`hpx-headline${visible ? ' is-visible' : ''} ${className}`.trim()}
      aria-label={text}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="hpx-headline-word"
          style={{ '--word-delay': `${index * stagger}ms` } as React.CSSProperties}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
};

export default HomepageHeadline;

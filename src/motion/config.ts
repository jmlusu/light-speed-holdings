export const MOTION = {
  ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
  stagger: 80,
  threshold: 0.18,
  rootMargin: '0px 0px -40px 0px',
} as const;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

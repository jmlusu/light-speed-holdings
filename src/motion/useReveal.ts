import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './config';

export function useReveal<T extends HTMLElement = HTMLElement>(options?: {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  immediate?: boolean;
}) {
  const { threshold = 0.18, rootMargin = '0px 0px -40px 0px', triggerOnce = true, immediate = false } = options || {};
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(() => immediate || prefersReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (immediate || prefersReducedMotion()) {
      setVisible(true);
      el.classList.add('is-visible');
      return;
    }
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      el.classList.add('is-visible');
      return;
    }
    // Check if element is already intersecting on mount;
    // this avoids the initial opacity-0 period before the observer fires.
    const rect = el.getBoundingClientRect();
    const isAboveViewport = rect.bottom < 0;
    const isBelowViewport = rect.top >= (window.innerHeight || document.documentElement.clientHeight);
    const isVisible = !(isAboveViewport || isBelowViewport);
    if (isVisible) {
      setVisible(true);
      el.classList.add('is-visible');
    }
    const obs = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e && e.isIntersecting) {
          setVisible(true);
          el.classList.add('is-visible');
          if (triggerOnce) obs.disconnect();
        } else if (!triggerOnce) {
          setVisible(false);
          el.classList.remove('is-visible');
        }
      },
      { threshold, rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, rootMargin, triggerOnce, immediate]);

  return { ref, visible };
}

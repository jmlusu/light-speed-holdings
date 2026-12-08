import React, { useEffect } from 'react';

const MOBILE_BREAKPOINT = 768;
const MAX_SHIFT_PX = 64;

/**
 * Subtle, opt-in parallax controller.
 *
 * Reads `[data-parallax]` elements (set on decorative media layers only —
 * never on text) and applies a small translateY driven by their position in
 * the viewport. Design constraints:
 *
 *  - Disabled entirely below 768px (expensive on mobile, and the shift hurts
 *    readability on small viewports).
 *  - Disabled under `prefers-reduced-motion: reduce`.
 *  - Bounded shift (≤64px) so nothing can be pushed out of its frame; the
 *    host elements use `overflow: hidden` as a second guard.
 *  - One rAF loop for all elements; updates are transform-only (composited),
 *    no layout reads inside the frame, and the loop idles when the page is
 *    hidden or scrolled less than a pixel.
 *  - Never scroll-jacks: native scrolling is untouched.
 *
 * Content is fully readable if this component never runs (no-JS path).
 */
export const HomepageParallax: React.FC = () => {
  useEffect(() => {
    if (!window.matchMedia) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia(`(min-width: ${MOBILE_BREAKPOINT}px)`);

    let frame = 0;
    let lastY = window.scrollY;

    const enabled = () => !motionQuery.matches && desktopQuery.matches;

    const update = () => {
      frame = 0;
      if (!enabled()) {
        document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
          el.style.transform = '';
        });
        return;
      }

      const viewportH = window.innerHeight;
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallaxSpeed ?? '0.1');
        const rect = el.getBoundingClientRect();
        /* -1 (below viewport) → +1 (above viewport), 0 when centred. */
        const progress = (rect.top + rect.height / 2 - viewportH / 2) / (viewportH / 2 + rect.height / 2);
        const shift = Math.max(-MAX_SHIFT_PX, Math.min(MAX_SHIFT_PX, -progress * speed * 260));
        el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (Math.abs(window.scrollY - lastY) < 1) return;
      lastY = window.scrollY;
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const onVisibility = () => {
      if (document.hidden && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      } else {
        onScroll();
      }
    };

    const remeasure = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', remeasure, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    motionQuery.addEventListener?.('change', remeasure);
    desktopQuery.addEventListener?.('change', remeasure);
    update();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', remeasure);
      document.removeEventListener('visibilitychange', onVisibility);
      motionQuery.removeEventListener?.('change', remeasure);
      desktopQuery.removeEventListener?.('change', remeasure);
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        el.style.transform = '';
      });
    };
  }, []);

  return null;
};

export default HomepageParallax;

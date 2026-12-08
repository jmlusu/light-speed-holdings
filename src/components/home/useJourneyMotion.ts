import { useEffect, type RefObject } from 'react';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Scroll-linked motion controller for the Journey section.
 *
 * It writes two unitless progress values as CSS custom properties on the
 * section root — `--j-overture-p` and `--j-index-p` — and lets CSS own every
 * distance, easing and media-query decision. No React state is touched on
 * scroll, there is one rAF loop, and the listener is passive.
 *
 *  0 → the block's top is still at the bottom of the viewport
 *  1 → the block's bottom has passed the top of the viewport
 *
 * `prefers-reduced-motion` pins both values to the neutral midpoint (which
 * resolves to a zero transform) and removes the scroll work entirely.
 */
export function useJourneyMotion(rootRef: RefObject<HTMLElement>): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const overture = root.querySelector<HTMLElement>('[data-journey-overture]');
    const index = root.querySelector<HTMLElement>('[data-journey-index]');
    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let frame = 0;
    let lastY = window.scrollY;
    let reduced = motionQuery?.matches ?? false;

    const setNeutral = () => {
      root.style.setProperty('--j-overture-p', '0.5');
      root.style.setProperty('--j-index-p', '0.5');
    };

    const progressFor = (element: HTMLElement | null): number => {
      if (!element) return 0.5;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      return clamp01((viewport - rect.top) / (viewport + rect.height));
    };

    const update = () => {
      frame = 0;
      if (reduced) {
        setNeutral();
        return;
      }
      root.style.setProperty('--j-overture-p', progressFor(overture).toFixed(4));
      root.style.setProperty('--j-index-p', progressFor(index).toFixed(4));
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const onScroll = () => {
      if (Math.abs(window.scrollY - lastY) < 1) return;
      lastY = window.scrollY;
      schedule();
    };

    const onResize = () => schedule();

    const onVisibility = () => {
      if (!document.hidden) schedule();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduced = event.matches;
      if (reduced && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      update();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    motionQuery?.addEventListener?.('change', onMotionChange);

    update();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      motionQuery?.removeEventListener?.('change', onMotionChange);
      root.style.removeProperty('--j-overture-p');
      root.style.removeProperty('--j-index-p');
    };
  }, [rootRef]);
}

export default useJourneyMotion;

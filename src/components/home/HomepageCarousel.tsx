import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  HOMEPAGE_CAROUSEL_LOGO,
  HOMEPAGE_CAROUSEL_SLIDES,
  type HomepageCarouselSlide,
} from '../../data/home/homepageContent';
import { HomepageImagePlaceholder } from './HomepageImagePlaceholder';

const AUTOPLAY_INTERVAL_MS = 8000;
const SWIPE_THRESHOLD_PX = 44;

interface HomepageCarouselProps {
  /** Retained for theme-aware chrome; the cinematic plate stays dark. */
  theme: 'light' | 'dark';
  slides?: readonly HomepageCarouselSlide[];
}

const useReducedMotion = (): boolean => {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(query.matches);
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
};

/**
 * Six-slide cinematic overture.
 *
 * The carousel is deliberately editorial rather than e-commerce: one large
 * cinematic plate, a numbered index, and restrained chrome. Automatic
 * progression is slow (8s), pauses on hover, focus, tab-hidden and
 * viewport-exit, and stops permanently after a manual selection until the
 * visitor explicitly resumes it. Reduced-motion visitors get a manual-only
 * carousel with instant transitions.
 *
 * The image sources live in `src/data/home/homepageContent.ts`; this
 * component only positions them. Every slot resolves through
 * `HomepageImagePlaceholder`, so removing an image degrades to a designed
 * plate rather than a broken frame.
 */
export const HomepageCarousel: React.FC<HomepageCarouselProps> = ({
  theme,
  slides = HOMEPAGE_CAROUSEL_SLIDES,
}) => {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const slideCount = slides.length;
  const activeSlide = slides[index];

  const goTo = useCallback(
    (nextIndex: number, fromUser = true) => {
      const count = Math.max(slideCount, 1);
      setIndex(((nextIndex % count) + count) % count);
      if (fromUser) setUserPaused(true);
    },
    [slideCount],
  );

  const goPrevious = useCallback(() => goTo(index - 1), [goTo, index]);
  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);

  /* Stop automatic progression while the visitor is interacting, reading
     elsewhere, or when the browser tab is hidden. */
  useEffect(() => {
    if (
      reducedMotion ||
      userPaused ||
      hovered ||
      focused ||
      !inView ||
      !pageVisible ||
      slideCount <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slideCount);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [reducedMotion, userPaused, hovered, focused, inView, pageVisible, slideCount]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => setPageVisible(!document.hidden);
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(slideCount - 1);
    }
  };

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX === 'number') {
      const distance = endX - touchStartX.current;
      if (Math.abs(distance) >= SWIPE_THRESHOLD_PX) {
        if (distance > 0) goPrevious();
        else goNext();
      }
    }
    touchStartX.current = null;
  };

  if (!activeSlide) return null;

  return (
    <div
      ref={rootRef}
      className="hpx-carousel"
      data-theme={theme}
      role="region"
      aria-roledescription="carousel"
      aria-label={`LightSpeed Holdings in ${slideCount} images`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="hpx-carousel-stage"
        aria-live={reducedMotion || userPaused ? 'polite' : 'off'}
        aria-atomic="true"
      >
        {slides.map((slide, slideIndex) => {
          const isActive = slideIndex === index;
          return (
            <figure
              key={slide.id}
              className={`hpx-carousel-slide${isActive ? ' is-active' : ''}`}
              aria-hidden={!isActive}
              data-slide={slide.id}
            >
              <HomepageImagePlaceholder
                src={slide.image.src}
                alt={slide.image.alt}
                ratio="16 / 9"
                label={slide.title}
                description={slide.caption}
                loading={slideIndex < 2 ? 'eager' : 'lazy'}
                width={slide.image.width}
                height={slide.image.height}
                sizes="100vw"
                className="hpx-carousel-media"
                imageClassName="hpx-carousel-image"
              />

              <div className="hpx-carousel-scrim" aria-hidden="true" />

              {/* Brand stamp overlaid on every slide. Decorative — the carousel
                  region and each slide already carry their own accessible names. */}
              <img
                className="hpx-carousel-logo"
                src={HOMEPAGE_CAROUSEL_LOGO}
                alt=""
                aria-hidden="true"
                width={1024}
                height={1024}
                loading={slideIndex < 2 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
              />

              <figcaption className="hpx-carousel-caption">
                <p className="hpx-carousel-kicker">
                  <span className="hpx-carousel-index">{slide.number}</span>
                  <span aria-hidden="true" className="hpx-carousel-rule" />
                  <span>LightSpeed / Visual Overture</span>
                </p>
                <h3 className="hpx-carousel-title">{slide.title}</h3>
                <p className="hpx-carousel-deck">{slide.caption}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="hpx-carousel-chrome">
        <div className="hpx-carousel-indicators" role="group" aria-label="Choose a slide">
          {slides.map((slide, slideIndex) => {
            const isActive = slideIndex === index;
            return (
              <button
                key={slide.id}
                type="button"
                className={`hpx-carousel-indicator${isActive ? ' is-active' : ''}`}
                onClick={() => goTo(slideIndex)}
                aria-label={`Show slide ${slide.number}: ${slide.title}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <span>{slide.number}</span>
              </button>
            );
          })}
        </div>

        <div className="hpx-carousel-controls">
          <span className="hpx-carousel-counter" aria-hidden="true">
            {activeSlide.number} / {String(slideCount).padStart(2, '0')}
          </span>

          {!reducedMotion && (
            <button
              type="button"
              className="hpx-carousel-control"
              onClick={() => setUserPaused((paused) => !paused)}
              aria-label={
                userPaused
                  ? 'Resume automatic slideshow'
                  : 'Pause automatic slideshow'
              }
            >
              {userPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            className="hpx-carousel-control"
            onClick={goPrevious}
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="hpx-carousel-control"
            onClick={goNext}
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomepageCarousel;

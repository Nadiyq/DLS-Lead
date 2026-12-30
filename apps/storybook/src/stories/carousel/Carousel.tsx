import React from 'react';
import { CarouselArrow } from './CarouselArrow';
import { PaginationDots } from '../pagination/PaginationDots';
import './carousel.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type CarouselOrientation = 'horizontal' | 'vertical';

export interface CarouselProps {
  /** Slide elements */
  children: React.ReactNode;
  /** Layout direction */
  orientation?: CarouselOrientation;
  /** Number of items visible at once */
  visibleItems?: number;
  /** Show "Slide X of Y" label */
  showLabel?: boolean;
  /** Show pagination dots */
  showDots?: boolean;
  /** Show navigation arrows */
  showArrows?: boolean;
  /** Controlled current index */
  current?: number;
  /** Called when slide changes */
  onSlideChange?: (index: number) => void;
  /** Names the carousel for screen readers, for example "Photos of the apartment" */
  'aria-label'?: string;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Constants
   --------------------------------------------------------------------------- */

const GAP = 12; // matches --dls-spacing-3
const SWIPE_START = 4; // px before a touch counts as a swipe or a scroll
const SWIPE_MIN = 40; // px a finger has to travel to change the slide

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      children,
      orientation = 'horizontal',
      visibleItems = 1,
      showLabel = false,
      showDots = true,
      showArrows = true,
      current: currentProp,
      onSlideChange,
      'aria-label': ariaLabel = 'Carousel',
      className,
    },
    ref,
  ) => {
    const slides = React.Children.toArray(children);
    const total = slides.length;
    const maxIndex = Math.max(0, total - visibleItems);

    const [internalIndex, setInternalIndex] = React.useState(0);
    const current = Math.max(0, Math.min(maxIndex, currentProp ?? internalIndex));

    const isVertical = orientation === 'vertical';

    const viewportRef = React.useRef<HTMLDivElement>(null);
    const [itemSize, setItemSize] = React.useState(0);

    React.useEffect(() => {
      if (!viewportRef.current) return;
      const firstSlide = viewportRef.current.querySelector('[aria-roledescription="slide"]');
      if (firstSlide) {
        const el = firstSlide as HTMLElement;
        setItemSize(isVertical ? el.offsetHeight : el.offsetWidth);
      }
    }, [isVertical, children]);

    const goTo = (index: number) => {
      const clamped = Math.max(0, Math.min(maxIndex, index));
      setInternalIndex(clamped);
      onSlideChange?.(clamped);
    };

    const prev = () => goTo(current - 1);
    const next = () => goTo(current + 1);
    const prevDir = isVertical ? 'up' : 'left';
    const nextDir = isVertical ? 'down' : 'right';

    // Swipe. The listeners are native, because React's touchmove can't stop the page from scrolling.
    const [drag, setDrag] = React.useState<number | null>(null);
    const swipe = React.useRef({ current, maxIndex, itemSize, goTo });
    React.useEffect(() => {
      swipe.current = { current, maxIndex, itemSize, goTo };
    });

    React.useEffect(() => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      let start: { x: number; y: number } | null = null;
      let swiping = false;
      let distance = 0;

      const reset = () => {
        start = null;
        swiping = false;
        distance = 0;
        setDrag(null);
      };

      const onStart = (event: TouchEvent) => {
        reset();
        // Two fingers zoom the page
        if (event.touches.length !== 1) return;
        start = { x: event.touches[0].clientX, y: event.touches[0].clientY };
      };

      const onMove = (event: TouchEvent) => {
        if (!start) return;
        if (event.touches.length !== 1) return reset();
        const dx = event.touches[0].clientX - start.x;
        const dy = event.touches[0].clientY - start.y;
        const along = isVertical ? dy : dx;
        const across = isVertical ? dx : dy;
        const { current: index, maxIndex: last, itemSize: size } = swipe.current;

        if (!swiping) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_START) return;
          const hasSlide = along < 0 ? index < last : index > 0;
          // Across the carousel, or past its end: leave the touch to the page
          if (Math.abs(along) <= Math.abs(across) || !hasSlide || !event.cancelable) {
            start = null;
            return;
          }
          swiping = true;
        }

        if (event.cancelable) event.preventDefault();
        const step = size + GAP;
        distance = Math.max(-(last - index) * step, Math.min(index * step, along));
        setDrag(distance);
      };

      const onEnd = () => {
        const { current: index, itemSize: size, goTo: go } = swipe.current;
        if (swiping && Math.abs(distance) >= SWIPE_MIN) {
          const slidesMoved = Math.max(1, Math.round(Math.abs(distance) / (size + GAP)));
          go(index - Math.sign(distance) * slidesMoved);
        }
        reset();
      };

      viewport.addEventListener('touchstart', onStart, { passive: true });
      viewport.addEventListener('touchmove', onMove, { passive: false });
      viewport.addEventListener('touchend', onEnd);
      viewport.addEventListener('touchcancel', reset);
      return () => {
        viewport.removeEventListener('touchstart', onStart);
        viewport.removeEventListener('touchmove', onMove);
        viewport.removeEventListener('touchend', onEnd);
        viewport.removeEventListener('touchcancel', reset);
      };
    }, [isVertical]);

    // Translate by one item + gap per step, plus the finger while swiping
    const offset = itemSize ? current * (itemSize + GAP) - (drag ?? 0) : 0;
    const translateProp = isVertical ? 'Y' : 'X';
    const trackStyle: React.CSSProperties = {
      transform: itemSize ? `translate${translateProp}(${-offset}px)` : undefined,
    };

    // Viewport size = visibleItems * itemSize + (visibleItems - 1) * gap
    const viewportSize = itemSize
      ? visibleItems * itemSize + (visibleItems - 1) * GAP
      : undefined;

    const viewportStyle: React.CSSProperties | undefined = viewportSize
      ? isVertical
        ? { height: viewportSize }
        : { width: viewportSize }
      : undefined;

    return (
      <div
        ref={ref}
        className={['dls-carousel', className].filter(Boolean).join(' ')}
        data-orientation={orientation}
        role="group"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
      >
        <div className="dls-carousel__content">
          {showArrows && (
            <CarouselArrow
              direction={prevDir}
              aria-label="Previous slide"
              disabled={current === 0}
              onClick={prev}
            />
          )}

          <div
            className="dls-carousel__viewport"
            ref={viewportRef}
            style={viewportStyle}
          >
            <div
              className="dls-carousel__track"
              data-swiping={drag === null ? undefined : ''}
              style={trackStyle}
            >
              {slides.map((slide, i) => (
                <div
                  key={i}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${i + 1} of ${total}`}
                  className="dls-carousel__slide"
                  // Slides out of view can't be tabbed to or read out
                  inert={i < current || i >= current + visibleItems}
                >
                  {slide}
                </div>
              ))}
            </div>
          </div>

          {showArrows && (
            <CarouselArrow
              direction={nextDir}
              aria-label="Next slide"
              disabled={current >= maxIndex}
              onClick={next}
            />
          )}
        </div>

        {(showLabel || showDots) && (
          <div className="dls-carousel__pagination">
            {showLabel && (
              <span className="dls-carousel__slide-label">
                Slide {current + 1} of {total}
              </span>
            )}
            {/* One dot per position: 5 slides with 3 visible have 3 positions */}
            {showDots && (
              <PaginationDots total={maxIndex + 1} current={current} onDotClick={goTo} />
            )}
          </div>
        )}
      </div>
    );
  },
);

Carousel.displayName = 'Carousel';

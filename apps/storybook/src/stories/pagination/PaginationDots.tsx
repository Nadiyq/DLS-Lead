import React from 'react';
import './pagination-dots.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export interface PaginationDotsProps {
  /** Total number of dots */
  total: number;
  /** Index of the current/active dot (0-based) */
  current?: number;
  /** Called when a dot is clicked */
  onDotClick?: (index: number) => void;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const PaginationDots = React.forwardRef<HTMLDivElement, PaginationDotsProps>(
  ({ total, current = 0, onDotClick, className }, ref) => {
    return (
      <div
        ref={ref}
        className={['dls-pagination-dots', className].filter(Boolean).join(' ')}
        role="tablist"
        aria-label="Slide navigation"
      >
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            className="dls-pagination-dot"
            data-current={i === current ? '' : undefined}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => onDotClick?.(i)}
          />
        ))}
      </div>
    );
  },
);

PaginationDots.displayName = 'PaginationDots';

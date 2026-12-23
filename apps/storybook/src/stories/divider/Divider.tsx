import React from 'react';
import './divider.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type DividerOrientation = 'horizontal' | 'vertical';

export type DividerVariant = 'default' | 'light';

export interface DividerProps {
  /** Orientation of the divider */
  orientation?: DividerOrientation;
  /** `light` is for filled surfaces, such as a filled button group */
  variant?: DividerVariant;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = 'horizontal', variant = 'default', className }, ref) => {
    return (
      <div
        ref={ref}
        className={['dls-divider', className].filter(Boolean).join(' ')}
        data-orientation={orientation}
        data-variant={variant}
        role="separator"
        aria-orientation={orientation}
      />
    );
  },
);

Divider.displayName = 'Divider';

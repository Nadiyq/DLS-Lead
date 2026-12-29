import React from 'react';
import { LoaderCircle as LoaderCircleIcon } from 'lucide-react';
import './spinner.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type SpinnerSize = '12' | '16' | '20' | '24' | '32';

export interface SpinnerProps {
  /** Size of the spinner in pixels */
  size?: SpinnerSize;
  /** Accessible label */
  'aria-label'?: string;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  (
    {
      size = '24',
      'aria-label': ariaLabel = 'Loading',
      className,
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={['dls-spinner', className].filter(Boolean).join(' ')}
        data-size={size}
        role="status"
        aria-label={ariaLabel}
      >
        {/* Lucide scales its 2px line with the icon. Size 32 stays at 2px, as in Figma: 1.5 * 32 / 24. */}
        <LoaderCircleIcon strokeWidth={size === '32' ? 1.5 : 2} aria-hidden="true" />
      </div>
    );
  },
);

Spinner.displayName = 'Spinner';

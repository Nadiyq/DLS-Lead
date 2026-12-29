import React from 'react';
import { Check as CheckIcon } from 'lucide-react';
import './checkmark.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type CheckmarkSize = 'm' | 's' | 'xs';

export interface CheckmarkProps {
  /** Size */
  size?: CheckmarkSize;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const Checkmark = React.forwardRef<HTMLDivElement, CheckmarkProps>(
  ({ size = 'm', className }, ref) => {
    return (
      <div
        ref={ref}
        className={['dls-checkmark', className].filter(Boolean).join(' ')}
        data-size={size}
      >
        <CheckIcon aria-hidden="true" />
      </div>
    );
  },
);

Checkmark.displayName = 'Checkmark';

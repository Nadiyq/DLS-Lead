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
  /** Says what is done, for a checkmark without text next to it. Leave it out when the text is there. */
  label?: string;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const Checkmark = React.forwardRef<HTMLDivElement, CheckmarkProps>(
  ({ size = 'm', label, className }, ref) => {
    return (
      <div
        ref={ref}
        className={['dls-checkmark', className].filter(Boolean).join(' ')}
        data-size={size}
        role={label ? 'img' : undefined}
        aria-label={label || undefined}
      >
        <CheckIcon aria-hidden="true" />
      </div>
    );
  },
);

Checkmark.displayName = 'Checkmark';

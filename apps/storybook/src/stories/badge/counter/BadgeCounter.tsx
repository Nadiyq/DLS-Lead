import React from 'react';
import './badge-counter.css';

export type BadgeCounterVariant = 'filled' | 'soft' | 'ghost';
export type BadgeCounterIntent = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';

export interface BadgeCounterProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The numeric value to display */
  value: number;
  /** Maximum value before showing "{max}+" */
  max?: number;
  /** Visual treatment for the numeric badge */
  variant?: BadgeCounterVariant;
  /** Semantic intent that controls color tokens */
  intent?: BadgeCounterIntent;
  /** Additional class name for the root count badge */
  className?: string;
}

export const BadgeCounter = React.forwardRef<HTMLSpanElement, BadgeCounterProps>(
  (
    {
      value,
      max = 99,
      variant = 'filled',
      intent = 'neutral',
      className,
      ...props
    },
    ref,
  ) => {
    const display = value > max ? `${max}+` : `${value}`;

    return (
      <span
        ref={ref}
        className={['dls-badge-counter', className].filter(Boolean).join(' ')}
        data-variant={variant}
        data-intent={intent}
        {...props}
      >
        {display}
      </span>
    );
  },
);

BadgeCounter.displayName = 'BadgeCounter';

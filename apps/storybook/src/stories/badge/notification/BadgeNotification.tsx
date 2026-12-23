import React from 'react';
import './badge-notification.css';

export type BadgeNotificationSize = 'xs' | 's' | 'm' | 'l';

export interface BadgeNotificationProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Numeric value to display. Ignored at size "xs" (dot-only). */
  value?: number;
  /** Maximum value before showing "{max}+" */
  max?: number;
  /** Badge dimensions and count typography */
  size?: BadgeNotificationSize;
  /** Additional class name for the root badge */
  className?: string;
}

export const BadgeNotification = React.forwardRef<HTMLSpanElement, BadgeNotificationProps>(
  (
    {
      value,
      max = 99,
      size = 'xs',
      className,
      ...props
    },
    ref,
  ) => {
    const showValue = size !== 'xs' && value !== undefined;
    const display = showValue
      ? value > max ? `${max}+` : `${value}`
      : null;

    return (
      <span
        ref={ref}
        className={['dls-badge-notification', className].filter(Boolean).join(' ')}
        data-size={size}
        role={props['aria-label'] ? 'img' : undefined}
        {...props}
      >
        {display}
      </span>
    );
  },
);

BadgeNotification.displayName = 'BadgeNotification';

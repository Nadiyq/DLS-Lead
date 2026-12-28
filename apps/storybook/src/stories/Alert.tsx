import React from 'react';
import { Actions } from './actions/Actions';
import './alert.css';
export { Info as InfoIcon, CheckCircle as CheckCircleIcon, AlertTriangle as AlertTriangleIcon, XCircle as XCircleIcon } from 'lucide-react';

export type AlertIntent = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';
export type AlertSize = 'm' | 's';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Semantic intent that controls alert color tokens and icon choice. */
  intent?: AlertIntent;
  /** Alert density, typography, and vertical sizing. */
  size?: AlertSize;
  /** Optional leading decorative icon. Use lucide-react icons. */
  icon?: React.ReactNode;
  /** Optional alert title. */
  title?: string;
  /** Optional supporting alert description. */
  description?: string;
  /** Optional content under the text, such as progress or a short list. */
  children?: React.ReactNode;
  /** Optional main action, a Button. It is filled and takes the size of the alert unless it sets its own. */
  primaryAction?: React.ReactNode;
  /** Optional second action, a Button. It is outline and takes the size of the alert unless it sets its own. */
  secondaryAction?: React.ReactNode;
  /** Additional class name for the root alert. */
  className?: string;
}

// Screen readers interrupt for these. The other intents wait until the user pauses.
const INTERRUPTING_INTENTS: AlertIntent[] = ['warning', 'danger'];

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      intent = 'neutral',
      size = 'm',
      icon,
      title,
      description,
      children,
      primaryAction,
      secondaryAction,
      className,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        role={INTERRUPTING_INTENTS.includes(intent) ? 'alert' : 'status'}
        className={['dls-alert', className].filter(Boolean).join(' ')}
        data-intent={intent}
        data-size={size}
        {...props}
      >
        {icon && <span className="dls-alert__icon" aria-hidden="true">{icon}</span>}
        {(title || description || children) && (
          <div className="dls-alert__body">
            {(title || description) && (
              <div className="dls-alert__text">
                {title && <div className="dls-alert__title">{title}</div>}
                {description && <div className="dls-alert__description">{description}</div>}
              </div>
            )}
            {children}
          </div>
        )}
        {(primaryAction || secondaryAction) && (
          <div className="dls-alert__actions">
            <Actions size={size} primaryAction={primaryAction} secondaryAction={secondaryAction} />
          </div>
        )}
      </div>
    );
  },
);

Alert.displayName = 'Alert';

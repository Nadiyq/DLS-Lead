import React from 'react';
import { Actions } from './actions/Actions';
import './alert-dialog.css';
export { Info as InfoIcon, CheckCircle as CheckCircleIcon, AlertTriangle as AlertTriangleIcon, XCircle as XCircleIcon } from 'lucide-react';

export type AlertDialogIntent = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger';
export type AlertDialogBreakpoint = 'desktop' | 'mobile';

export interface AlertDialogProps
  extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'onClose'> {
  /** Semantic intent that controls icon color and action button intent. */
  intent?: AlertDialogIntent;
  /** Desktop or stacked mobile layout. Follows the screen width when omitted. */
  breakpoint?: AlertDialogBreakpoint;
  /** Whether the native dialog is shown with showModal(). */
  open?: boolean;
  /** Optional leading decorative icon. Use lucide-react icons. */
  icon?: React.ReactNode;
  /** Dialog title used as the accessible name when present. */
  title?: string;
  /** Optional supporting text used as the accessible description when present. */
  description?: string;
  /** Optional content between the description and the actions, such as one field. */
  children?: React.ReactNode;
  /** Primary action slot, a Button. It is filled unless it sets its own variant. */
  primaryAction?: React.ReactNode;
  /** Secondary action slot, a Button. It is outline unless it sets its own variant. */
  secondaryAction?: React.ReactNode;
  /** Called when native cancel, such as Escape, requests the dialog to close. */
  onClose?: () => void;
  /** Additional class name for the root dialog. */
  className?: string;
}

export const AlertDialog = React.forwardRef<HTMLDialogElement, AlertDialogProps>(
  (
    {
      intent = 'neutral',
      breakpoint,
      open = false,
      icon,
      title,
      description,
      children,
      primaryAction,
      secondaryAction,
      onClose,
      onCancel: onCancelProp,
      className,
      ...props
    },
    ref,
  ) => {
    const dialogRef = React.useRef<HTMLDialogElement>(null);
    const mergedRef = useMergedRef(ref, dialogRef);
    const isSmallScreen = useSmallScreen();
    const layout = breakpoint ?? (isSmallScreen ? 'mobile' : 'desktop');
    const reactId = React.useId();
    const titleId = `${reactId}-title`;
    const descriptionId = `${reactId}-description`;
    const labelledBy = props['aria-labelledby'] ?? (title ? titleId : undefined);
    const describedBy = props['aria-describedby'] ?? (description ? descriptionId : undefined);

    React.useEffect(() => {
      const el = dialogRef.current;
      if (!el) return;
      if (open && !el.open) {
        el.showModal();
      } else if (!open && el.open) {
        el.close();
      }
    }, [open]);

    const handleCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
      e.preventDefault();
      onCancelProp?.(e);
      onClose?.();
    };

    const hasActions = primaryAction || secondaryAction;

    return (
      <dialog
        role="alertdialog"
        ref={mergedRef}
        className={['dls-alert-dialog', className].filter(Boolean).join(' ')}
        data-intent={intent}
        data-breakpoint={layout}
        {...props}
        onCancel={handleCancel}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
      >
        <div className="dls-alert-dialog__content">
          {icon && <span className="dls-alert-dialog__icon" aria-hidden="true">{icon}</span>}
          <div className="dls-alert-dialog__body">
            {(title || description) && (
              <div className="dls-alert-dialog__text">
                {title && <div className="dls-alert-dialog__title" id={titleId}>{title}</div>}
                {description && (
                  <div className="dls-alert-dialog__description" id={descriptionId}>
                    {description}
                  </div>
                )}
              </div>
            )}
            {children}
          </div>
        </div>
        {hasActions && (
          <Actions
            orientation={layout === 'mobile' ? 'vertical' : 'horizontal'}
            align={layout === 'mobile' ? 'stretch' : 'right'}
            primaryAction={primaryAction}
            secondaryAction={secondaryAction}
          />
        )}
      </dialog>
    );
  },
);

AlertDialog.displayName = 'AlertDialog';

const SMALL_SCREEN = '(max-width: 480px)';

function subscribeToScreen(onChange: () => void) {
  const query = window.matchMedia(SMALL_SCREEN);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function useSmallScreen() {
  return React.useSyncExternalStore(
    subscribeToScreen,
    () => window.matchMedia(SMALL_SCREEN).matches,
    () => false,
  );
}

function useMergedRef<T>(
  ...refs: (React.Ref<T> | undefined)[]
): React.RefCallback<T> {
  return React.useCallback((node: T | null) => {
    refs.forEach((ref) => {
      if (typeof ref === 'function') ref(node);
      else if (ref && typeof ref === 'object')
        (ref as React.MutableRefObject<T | null>).current = node;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, refs);
}

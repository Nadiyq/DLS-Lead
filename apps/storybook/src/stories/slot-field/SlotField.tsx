import React from 'react';
import { X as XIcon } from 'lucide-react';
import { FieldLabel, FieldMessage } from '../internal/FieldText';
import './slot-field.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export interface SlotFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text */
  label?: string;
  /** Hint text */
  hint?: string;
  /** Error message */
  error?: string;
  /** Leading icon element */
  iconStart?: React.ReactNode;
  /** Trailing icon element */
  iconEnd?: React.ReactNode;
  /** Leading slot content (rendered after iconStart) */
  slotLeft?: React.ReactNode;
  /** Trailing slot content (rendered after iconEnd) */
  slotRight?: React.ReactNode;
  /** Show clear button when value is present */
  clearable?: boolean;
  /** Clear callback */
  onClear?: () => void;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const SlotField = React.forwardRef<HTMLInputElement, SlotFieldProps>(
  (
    {
      label,
      hint,
      error,
      iconStart,
      iconEnd,
      slotLeft,
      slotRight,
      clearable,
      onClear,
      disabled,
      value,
      className,
      id,
      ...props
    },
    ref,
  ) => {
    const hasError = !!error;
    const hasValue = value !== undefined && value !== '';
    const reactId = React.useId();
    const inputId = id || reactId;
    const hintId = `${reactId}-hint`;

    return (
      <div className={['dls-slot-field', className].filter(Boolean).join(' ')}>
        <FieldLabel htmlFor={inputId} disabled={disabled}>{label}</FieldLabel>

        <div
          className="dls-slot-field__field"
          data-disabled={disabled || undefined}
          data-error={hasError || undefined}
        >
          {iconStart && (
            <span className="dls-slot-field__icon" aria-hidden="true">{iconStart}</span>
          )}

          {slotLeft && (
            <span className="dls-slot-field__slot">{slotLeft}</span>
          )}

          <input
            ref={ref}
            id={inputId}
            className="dls-slot-field__input"
            disabled={disabled}
            value={value}
            aria-invalid={hasError || undefined}
            aria-describedby={(hint || hasError) ? hintId : undefined}
            {...props}
          />

          {clearable && hasValue && !disabled && (
            <button
              type="button"
              className="dls-slot-field__clear"
              onClick={onClear}
              aria-label="Clear"
            >
              <XIcon />
            </button>
          )}

          {iconEnd && (
            <span className="dls-slot-field__icon" aria-hidden="true">{iconEnd}</span>
          )}

          {slotRight && (
            <span className="dls-slot-field__slot">{slotRight}</span>
          )}
        </div>

        <FieldMessage id={hintId} hint={hint} error={error} />
      </div>
    );
  },
);

SlotField.displayName = 'SlotField';

import React from 'react';
import { X as XIcon } from 'lucide-react';
import { FieldLabel, FieldMessage } from '../internal/FieldText';
import './text-field.css';

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text above the input */
  label?: string;
  /** Hint text below the input */
  hint?: string;
  /** Error message — puts the field in error state */
  error?: string;
  /** Show a clear button when input has value */
  clearable?: boolean;
  /** Callback when clear button is clicked */
  onClear?: () => void;
  /** Leading icon inside the input */
  iconStart?: React.ReactNode;
  /** Trailing icon inside the input (replaced by clear icon when clearable + filled) */
  iconEnd?: React.ReactNode;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      hint,
      error,
      clearable = false,
      onClear,
      iconStart,
      iconEnd,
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
    const showClear = clearable && hasValue && !disabled;
    const reactId = React.useId();
    const inputId = id || reactId;
    const hintId = `${inputId}-hint`;

    return (
      <div className={['dls-text-field', className].filter(Boolean).join(' ')}>
        <FieldLabel htmlFor={inputId} disabled={disabled}>{label}</FieldLabel>

        <div
          className="dls-text-field__field"
          data-error={hasError || undefined}
          data-disabled={disabled || undefined}
        >
          {iconStart && (
            <span className="dls-text-field__icon-start" aria-hidden="true">
              {iconStart}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className="dls-text-field__input"
            disabled={disabled}
            value={value}
            aria-invalid={hasError || undefined}
            aria-describedby={(hint || hasError) ? hintId : undefined}
            {...props}
          />
          {showClear ? (
            <button
              type="button"
              className="dls-text-field__clear"
              onClick={onClear}
              aria-label="Clear input"
            >
              <XIcon />
            </button>
          ) : (
            iconEnd && (
              <span className="dls-text-field__icon-end" aria-hidden="true">
                {iconEnd}
              </span>
            )
          )}
        </div>

        <FieldMessage id={hintId} hint={hint} error={error} />
      </div>
    );
  },
);

TextField.displayName = 'TextField';

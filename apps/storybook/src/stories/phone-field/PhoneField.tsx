import React from 'react';
import {
  ChevronDown as ChevronDownIcon,
  X as XIcon,
  TriangleAlert as TriangleAlertIcon,
} from 'lucide-react';
import './phone-field.css';

/* ---------------------------------------------------------------------------
   Country data type
   --------------------------------------------------------------------------- */

export interface CountryOption {
  /** ISO 3166-1 alpha-2 code (e.g. "US") */
  code: string;
  /** Dial code with + (e.g. "+1") */
  dialCode: string;
  /** Flag emoji (e.g. "🇺🇸") */
  flag: string;
  /** Country name for aria-label */
  name: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export interface PhoneFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Label text above the input */
  label?: string;
  /** Hint text below the input */
  hint?: string;
  /** Error message — puts the field in error state */
  error?: string;
  /** Selected country */
  country?: CountryOption;
  /** Callback when the country selector is clicked */
  onCountryClick?: React.MouseEventHandler;
  /** Callback when clear button is clicked */
  onClear?: () => void;
}

const DEFAULT_COUNTRY: CountryOption = {
  code: 'US',
  dialCode: '+1',
  flag: '🇺🇸',
  name: 'United States',
};

export const PhoneField = React.forwardRef<HTMLInputElement, PhoneFieldProps>(
  (
    {
      label,
      hint,
      error,
      country = DEFAULT_COUNTRY,
      onCountryClick,
      onClear,
      disabled,
      value,
      className,
      id,
      placeholder = '000-000-0000',
      ...props
    },
    ref,
  ) => {
    const hasError = !!error;
    const hasValue = value !== undefined && value !== '';
    const reactId = React.useId();
    const inputId = id || reactId;
    const hintId = `${inputId}-hint`;

    return (
      <div className={['dls-phone-field', className].filter(Boolean).join(' ')}>
        {label && (
          <label
            className="dls-phone-field__label"
            htmlFor={inputId}
            data-disabled={disabled || undefined}
          >
            {label}
          </label>
        )}

        <div
          className="dls-phone-field__box"
          role="group"
          aria-disabled={disabled || undefined}
          data-disabled={disabled || undefined}
          data-error={hasError || undefined}
          data-filled={hasValue || undefined}
        >
          <button
            type="button"
            className="dls-phone-field__country"
            onClick={onCountryClick}
            disabled={disabled}
            aria-label={`Selected country: ${country.name}. Click to change.`}
          >
            <span className="dls-phone-field__flag">{country.flag}</span>
            <span className="dls-phone-field__chevron" aria-hidden="true">
              <ChevronDownIcon />
            </span>
          </button>

          <span className="dls-phone-field__code">{country.dialCode}</span>

          <input
            ref={ref}
            id={inputId}
            type="tel"
            className="dls-phone-field__input"
            disabled={disabled}
            value={value}
            placeholder={placeholder}
            aria-invalid={hasError || undefined}
            aria-describedby={(hint || hasError) ? hintId : undefined}
            {...props}
          />

          {hasValue && !disabled && (
            <button
              type="button"
              className="dls-phone-field__clear"
              onClick={onClear}
              aria-label="Clear phone number"
            >
              <XIcon />
            </button>
          )}
        </div>

        {(hint || hasError) && (
          <div
            id={hintId}
            className="dls-phone-field__hint"
            data-error={hasError || undefined}
          >
            {hasError && (
              <span className="dls-phone-field__hint-icon" aria-hidden="true">
                <TriangleAlertIcon />
              </span>
            )}
            <span>{error || hint}</span>
          </div>
        )}
      </div>
    );
  },
);

PhoneField.displayName = 'PhoneField';

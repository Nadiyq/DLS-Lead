import React from 'react';
import { X as XIcon } from 'lucide-react';
import { FieldLabel, FieldMessage } from '../internal/FieldText';
import './input-group.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type InputGroupSize = 's' | 'm';
export type InputGroupLocation = 'start' | 'end' | 'both';

export interface InputGroupProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text above the group */
  label?: string;
  /** Hint text below the group */
  hint?: string;
  /** Error message. Puts the group in error state */
  error?: string;
  /** Button label(s): string for one side, [start, end] for both */
  buttonLabel: string | [string, string];
  /** Icon before the button label: one for one side, [start, end] for both. Use lucide-react icons. */
  buttonIcon?: React.ReactElement | [React.ReactElement?, React.ReactElement?];
  /** Icon after the button label: one for one side, [start, end] for both. Use lucide-react icons. */
  buttonIconEnd?: React.ReactElement | [React.ReactElement?, React.ReactElement?];
  /** Show only the icons in the buttons. `buttonLabel` stays as the accessible name. */
  buttonIconOnly?: boolean;
  /** Button position relative to input */
  location?: InputGroupLocation;
  /** Size */
  size?: InputGroupSize;
  /** Leading icon or short sign inside the field */
  iconStart?: React.ReactNode;
  /** Trailing icon or short sign inside the field (replaced by the clear button when clearable + filled) */
  iconEnd?: React.ReactNode;
  /** Show a clear button when the input has a value */
  clearable?: boolean;
  /** Callback when the clear button is clicked */
  onClear?: () => void;
  /** Start button click */
  onStartClick?: React.MouseEventHandler;
  /** End button click */
  onEndClick?: React.MouseEventHandler;
  /** Start button disabled */
  startDisabled?: boolean;
  /** End button disabled */
  endDisabled?: boolean;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(
  (
    {
      label,
      hint,
      error,
      buttonLabel,
      buttonIcon,
      buttonIconEnd,
      buttonIconOnly = false,
      location = 'start',
      size = 'm',
      iconStart,
      iconEnd,
      clearable = false,
      onClear,
      onStartClick,
      onEndClick,
      startDisabled,
      endDisabled,
      disabled,
      value,
      className,
      id,
      ...inputProps
    },
    ref,
  ) => {
    const hasError = !!error;
    const showClear = clearable && value !== undefined && value !== '' && !disabled;
    const reactId = React.useId();
    const inputId = id || reactId;
    const hintId = `${inputId}-hint`;

    const renderButton = (side: 0 | 1) => {
      const text = Array.isArray(buttonLabel) ? buttonLabel[side] : buttonLabel;
      const icon = Array.isArray(buttonIcon) ? buttonIcon[side] : buttonIcon;
      const iconAfter = Array.isArray(buttonIconEnd) ? buttonIconEnd[side] : buttonIconEnd;
      return (
        <button
          type="button"
          className="dls-input-group__button"
          data-icon-only={buttonIconOnly || undefined}
          aria-label={buttonIconOnly ? text : undefined}
          onClick={side === 0 ? onStartClick : onEndClick}
          disabled={disabled || (side === 0 ? startDisabled : endDisabled)}
        >
          {icon && <span className="dls-input-group__button-icon" aria-hidden="true">{icon}</span>}
          {!buttonIconOnly && text}
          {iconAfter && <span className="dls-input-group__button-icon" aria-hidden="true">{iconAfter}</span>}
        </button>
      );
    };

    return (
      <div className={['dls-input-group', className].filter(Boolean).join(' ')} data-size={size}>
        <FieldLabel htmlFor={inputId} disabled={disabled}>{label}</FieldLabel>

        <div
          className="dls-input-group__box"
          data-error={hasError || undefined}
          data-disabled={disabled || undefined}
        >
          {location !== 'end' && (
            <>
              {renderButton(0)}
              <span className="dls-input-group__divider" />
            </>
          )}

          <div className="dls-input-group__field">
            {iconStart && <span className="dls-input-group__icon" aria-hidden="true">{iconStart}</span>}
            <input
              ref={ref}
              id={inputId}
              className="dls-input-group__input"
              disabled={disabled}
              value={value}
              aria-invalid={hasError || undefined}
              aria-describedby={(hint || hasError) ? hintId : undefined}
              {...inputProps}
            />
            {showClear ? (
              <button type="button" className="dls-input-group__clear" onClick={onClear} aria-label="Clear input">
                <XIcon />
              </button>
            ) : (
              iconEnd && <span className="dls-input-group__icon" aria-hidden="true">{iconEnd}</span>
            )}
          </div>

          {location !== 'start' && (
            <>
              <span className="dls-input-group__divider" />
              {renderButton(1)}
            </>
          )}
        </div>

        <FieldMessage id={hintId} hint={hint} error={error} />
      </div>
    );
  },
);

InputGroup.displayName = 'InputGroup';

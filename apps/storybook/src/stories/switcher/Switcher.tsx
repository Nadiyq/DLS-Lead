import React from 'react';
import './switcher.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type SwitcherTextOrientation = 'right' | 'left';

export interface SwitcherProps {
  /** Checked (on) state */
  checked?: boolean;
  /** Disabled */
  disabled?: boolean;
  /** Label text */
  label?: string;
  /** Description text below the label */
  description?: string;
  /** Position of the text relative to the switcher */
  textOrientation?: SwitcherTextOrientation;
  /** Called on change */
  onChange?: (checked: boolean) => void;
  className?: string;
  /** Native name attribute */
  name?: string;
  /** Native value attribute */
  value?: string;
  /** Accessible label when no visible label is rendered */
  'aria-label'?: string;
  /** Id of the element that labels the control */
  'aria-labelledby'?: string;
  /** Id of the element that describes the control */
  'aria-describedby'?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const Switcher = React.forwardRef<HTMLInputElement, SwitcherProps>(
  (
    {
      checked = false,
      disabled = false,
      label,
      description,
      textOrientation = 'right',
      onChange,
      className,
      name,
      value,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledby,
      'aria-describedby': ariaDescribedby,
    },
    ref,
  ) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.checked);
    };

    return (
      <label
        className={['dls-switcher', className].filter(Boolean).join(' ')}
        data-text-orientation={textOrientation !== 'right' ? textOrientation : undefined}
      >
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          className="dls-switcher__input"
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
          name={name}
          value={value}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-describedby={ariaDescribedby}
        />
        <span className="dls-switcher__track-wrapper">
          <span className="dls-switcher__track">
            <span className="dls-switcher__toggle" />
          </span>
        </span>
        {(label || description) && (
          <span className="dls-switcher__text">
            {label && <span className="dls-switcher__label">{label}</span>}
            {description && <span className="dls-switcher__description">{description}</span>}
          </span>
        )}
      </label>
    );
  },
);

Switcher.displayName = 'Switcher';

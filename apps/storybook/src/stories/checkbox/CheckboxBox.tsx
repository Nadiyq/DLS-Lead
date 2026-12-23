import React from 'react';
import { Checkbox } from './Checkbox';
import './checkbox-box.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type CheckboxBoxTextOrientation = 'right' | 'left';

export interface CheckboxBoxProps {
  /** Checked state */
  checked?: boolean;
  /** Disabled */
  disabled?: boolean;
  /** Label text */
  label?: string;
  /** Description text */
  description?: string;
  /** Text position relative to checkbox */
  textOrientation?: CheckboxBoxTextOrientation;
  /** Called on change */
  onChange?: (checked: boolean) => void;
  className?: string;
  /** Native name */
  name?: string;
  /** Native value */
  value?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const CheckboxBox = React.forwardRef<HTMLDivElement, CheckboxBoxProps>(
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
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const textId = React.useId();
    const labelId = `${textId}-label`;
    const descriptionId = `${textId}-description`;

    // The native input is the control. Clicks on the rest of the box are
    // forwarded to it; clicks inside its own <label> already reach it.
    const handleClick = (e: React.MouseEvent) => {
      if ((e.target as Element).closest('.dls-checkbox')) return;
      inputRef.current?.click();
    };

    return (
      <div
        ref={ref}
        className={['dls-checkbox-box', className].filter(Boolean).join(' ')}
        data-text-orientation={textOrientation !== 'right' ? textOrientation : undefined}
        data-selected={checked ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        role="group"
        aria-disabled={disabled || undefined}
        onClick={handleClick}
      >
        <Checkbox
          ref={inputRef}
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          name={name}
          value={value}
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={description ? descriptionId : undefined}
        />
        {(label || description) && (
          <div className="dls-checkbox-box__text">
            {label && <span id={labelId} className="dls-checkbox-box__label">{label}</span>}
            {description && <span id={descriptionId} className="dls-checkbox-box__description">{description}</span>}
          </div>
        )}
      </div>
    );
  },
);

CheckboxBox.displayName = 'CheckboxBox';

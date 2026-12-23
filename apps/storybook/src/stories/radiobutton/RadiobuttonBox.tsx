import React from 'react';
import { Radiobutton } from './Radiobutton';
import './radiobutton-box.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type RadiobuttonBoxTextOrientation = 'right' | 'left';

export interface RadiobuttonBoxProps {
  /** Selected state */
  checked?: boolean;
  /** Disabled */
  disabled?: boolean;
  /** Label text */
  label?: string;
  /** Description text */
  description?: string;
  /** Text position relative to radiobutton */
  textOrientation?: RadiobuttonBoxTextOrientation;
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

export const RadiobuttonBox = React.forwardRef<HTMLDivElement, RadiobuttonBoxProps>(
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
      if ((e.target as Element).closest('.dls-radiobutton')) return;
      inputRef.current?.click();
    };

    return (
      <div
        ref={ref}
        className={['dls-radiobutton-box', className].filter(Boolean).join(' ')}
        data-text-orientation={textOrientation !== 'right' ? textOrientation : undefined}
        data-selected={checked ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        role="group"
        aria-disabled={disabled || undefined}
        onClick={handleClick}
      >
        <Radiobutton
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
          <div className="dls-radiobutton-box__text">
            {label && <span id={labelId} className="dls-radiobutton-box__label">{label}</span>}
            {description && <span id={descriptionId} className="dls-radiobutton-box__description">{description}</span>}
          </div>
        )}
      </div>
    );
  },
);

RadiobuttonBox.displayName = 'RadiobuttonBox';

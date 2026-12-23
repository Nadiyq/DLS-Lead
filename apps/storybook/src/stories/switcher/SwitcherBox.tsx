import React from 'react';
import { Switcher } from './Switcher';
import './switcher-box.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type SwitcherBoxTextOrientation = 'right' | 'left';

export interface SwitcherBoxProps {
  /** Checked (on) state */
  checked?: boolean;
  /** Disabled */
  disabled?: boolean;
  /** Label text */
  label?: string;
  /** Description text */
  description?: string;
  /** Text position relative to switcher */
  textOrientation?: SwitcherBoxTextOrientation;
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

export const SwitcherBox = React.forwardRef<HTMLDivElement, SwitcherBoxProps>(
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
      if ((e.target as Element).closest('.dls-switcher')) return;
      inputRef.current?.click();
    };

    return (
      <div
        ref={ref}
        className={['dls-switcher-box', className].filter(Boolean).join(' ')}
        data-text-orientation={textOrientation !== 'right' ? textOrientation : undefined}
        data-selected={checked ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        role="group"
        aria-disabled={disabled || undefined}
        onClick={handleClick}
      >
        <Switcher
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
          <div className="dls-switcher-box__text">
            {label && <span id={labelId} className="dls-switcher-box__label">{label}</span>}
            {description && <span id={descriptionId} className="dls-switcher-box__description">{description}</span>}
          </div>
        )}
      </div>
    );
  },
);

SwitcherBox.displayName = 'SwitcherBox';

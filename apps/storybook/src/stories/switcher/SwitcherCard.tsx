import React from 'react';
import { Switcher } from './Switcher';
import './switcher-card.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type SwitcherCardTextPosition = 'right' | 'left';

export interface SwitcherCardProps {
  /** Checked (on) state */
  checked?: boolean;
  /** Disabled */
  disabled?: boolean;
  /** Label text */
  label?: string;
  /** Description text */
  description?: string;
  /** Text position relative to switcher */
  textPosition?: SwitcherCardTextPosition;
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

export const SwitcherCard = React.forwardRef<HTMLDivElement, SwitcherCardProps>(
  (
    {
      checked = false,
      disabled = false,
      label,
      description,
      textPosition = 'right',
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

    // The native input is the control. Clicks on the rest of the card are
    // forwarded to it; clicks inside its own <label> already reach it.
    const handleClick = (e: React.MouseEvent) => {
      if ((e.target as Element).closest('.dls-switcher')) return;
      inputRef.current?.click();
    };

    return (
      <div
        ref={ref}
        className={['dls-switcher-card', className].filter(Boolean).join(' ')}
        data-text-position={textPosition !== 'right' ? textPosition : undefined}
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
          <div className="dls-switcher-card__text">
            {label && <span id={labelId} className="dls-switcher-card__label">{label}</span>}
            {description && <span id={descriptionId} className="dls-switcher-card__description">{description}</span>}
          </div>
        )}
      </div>
    );
  },
);

SwitcherCard.displayName = 'SwitcherCard';

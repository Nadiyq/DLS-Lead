import React from 'react';
import { Checkbox } from './Checkbox';
import './checkbox-card.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type CheckboxCardTextPosition = 'right' | 'left';

export interface CheckboxCardProps {
  /** Checked state */
  checked?: boolean;
  /** Disabled */
  disabled?: boolean;
  /** Label text */
  label?: string;
  /** Description text */
  description?: string;
  /** Text position relative to checkbox */
  textPosition?: CheckboxCardTextPosition;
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

export const CheckboxCard = React.forwardRef<HTMLDivElement, CheckboxCardProps>(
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

    // The native input is the control. Clicks on the rest of the box are
    // forwarded to it; clicks inside its own <label> already reach it.
    const handleClick = (e: React.MouseEvent) => {
      if ((e.target as Element).closest('.dls-checkbox')) return;
      inputRef.current?.click();
    };

    return (
      <div
        ref={ref}
        className={['dls-checkbox-card', className].filter(Boolean).join(' ')}
        data-text-position={textPosition !== 'right' ? textPosition : undefined}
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
          <div className="dls-checkbox-card__text">
            {label && <span id={labelId} className="dls-checkbox-card__label">{label}</span>}
            {description && <span id={descriptionId} className="dls-checkbox-card__description">{description}</span>}
          </div>
        )}
      </div>
    );
  },
);

CheckboxCard.displayName = 'CheckboxCard';

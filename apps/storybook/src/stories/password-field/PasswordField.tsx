import React from 'react';
import { Eye as EyeIcon, EyeOff as EyeOffIcon } from 'lucide-react';
import { SlotField } from '../slot-field/SlotField';
import './password-field.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export interface PasswordFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Label text */
  label?: string;
  /** Hint text */
  hint?: string;
  /** Error message */
  error?: string;
  /** Show clear button when value is present */
  clearable?: boolean;
  /** Clear callback */
  onClear?: () => void;
  /** Show the value as plain text when the field first renders */
  defaultVisible?: boolean;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const PasswordField = React.forwardRef<HTMLInputElement, PasswordFieldProps>(
  ({ defaultVisible = false, disabled, ...props }, ref) => {
    const [visible, setVisible] = React.useState(defaultVisible);

    return (
      <SlotField
        ref={ref}
        disabled={disabled}
        {...props}
        type={visible ? 'text' : 'password'}
        slotLeft={
          <button
            type="button"
            className="dls-password-field__toggle"
            aria-label={visible ? 'Hide password' : 'Show password'}
            disabled={disabled}
            onClick={() => setVisible((current) => !current)}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        }
      />
    );
  },
);

PasswordField.displayName = 'PasswordField';

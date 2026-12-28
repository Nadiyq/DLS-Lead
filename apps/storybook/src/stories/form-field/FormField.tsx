import React from 'react';
import { Info as InfoIcon } from 'lucide-react';
import { FieldLabel, FieldMessage } from '../internal/FieldText';
import './form-field.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type FormFieldOrientation = 'vertical' | 'horizontal';

export interface FormFieldProps {
  /** Label text */
  label?: string;
  /** Hint text */
  hint?: string;
  /** Show info icon next to label */
  showInfo?: boolean;
  /** Info icon click/hover handler */
  onInfoClick?: React.MouseEventHandler;
  /** Layout orientation */
  orientation?: FormFieldOrientation;
  /** htmlFor linking to input */
  htmlFor?: string;
  disabled?: boolean;
  /** The input component */
  children: React.ReactNode;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  (
    {
      label,
      hint,
      showInfo,
      onInfoClick,
      orientation = 'vertical',
      htmlFor,
      disabled = false,
      children,
      className,
    },
    ref,
  ) => {
    const labelContent = label && (
      <div className="dls-form-field__label-row">
        <FieldLabel htmlFor={htmlFor} disabled={disabled}>{label}</FieldLabel>
        {showInfo && (
          <button
            type="button"
            className="dls-form-field__info"
            onClick={onInfoClick}
            aria-label="More info"
          >
            <InfoIcon aria-hidden="true" />
          </button>
        )}
      </div>
    );

    const hintContent = <FieldMessage hint={hint} disabled={disabled} />;

    if (orientation === 'horizontal') {
      return (
        <div
          ref={ref}
          className={['dls-form-field', className].filter(Boolean).join(' ')}
          data-orientation="horizontal"
        >
          <div className="dls-form-field__left">
            {labelContent}
            {hintContent}
          </div>
          <div className="dls-form-field__input">
            {children}
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={['dls-form-field', className].filter(Boolean).join(' ')}
        data-orientation="vertical"
      >
        {labelContent}
        <div className="dls-form-field__input">
          {children}
        </div>
        {hintContent}
      </div>
    );
  },
);

FormField.displayName = 'FormField';

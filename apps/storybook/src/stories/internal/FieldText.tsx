import React from 'react';
import { TriangleAlert as TriangleAlertIcon } from 'lucide-react';
import '../form-field/form-field.css';

/* The one label and the one hint / error row that FormField and every field render. */

export interface FieldLabelProps {
  children?: React.ReactNode;
  /** Id of the input. Without it, the label is plain text that a group can point to by id. */
  htmlFor?: string;
  id?: string;
  disabled?: boolean;
}

export const FieldLabel = ({ children, htmlFor, id, disabled }: FieldLabelProps) => {
  if (!children) return null;
  const Tag = htmlFor ? 'label' : 'span';
  return (
    <Tag
      id={id}
      className="dls-form-field__label"
      data-disabled={disabled || undefined}
      {...(htmlFor && { htmlFor })}
    >
      {children}
    </Tag>
  );
};

export interface FieldMessageProps {
  id?: string;
  hint?: string;
  /** Replaces the hint and adds the warning icon */
  error?: string;
  disabled?: boolean;
}

export const FieldMessage = ({ id, hint, error, disabled }: FieldMessageProps) => {
  if (!hint && !error) return null;
  return (
    <div
      id={id}
      className="dls-form-field__hint"
      data-error={error ? true : undefined}
      data-disabled={disabled || undefined}
    >
      {error && (
        <span className="dls-form-field__hint-icon" aria-hidden="true">
          <TriangleAlertIcon />
        </span>
      )}
      <span>{error || hint}</span>
    </div>
  );
};

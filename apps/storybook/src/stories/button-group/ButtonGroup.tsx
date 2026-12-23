import React from 'react';
import { ButtonGroupContext } from '../Button';
import './button-group.css';

export type ButtonGroupVariant = 'filled' | 'outline' | 'soft' | 'ghost';
export type ButtonGroupOrientation = 'horizontal' | 'vertical';
export type ButtonGroupSize = 'm' | 's';

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Visual style of the group. Its buttons follow, unless they set their own. */
  variant?: ButtonGroupVariant;
  orientation?: ButtonGroupOrientation;
  /** Size of the group. Its buttons follow, unless they set their own. */
  size?: ButtonGroupSize;
  children: React.ReactNode;
  className?: string;
}

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  (
    {
      variant = 'filled',
      orientation = 'horizontal',
      size = 'm',
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const context = React.useMemo(() => ({ variant, size }), [variant, size]);
    return (
      <div
        ref={ref}
        role="group"
        className={['dls-button-group', className].filter(Boolean).join(' ')}
        data-variant={variant}
        data-orientation={orientation}
        data-size={size}
        {...props}
      >
        <ButtonGroupContext.Provider value={context}>{children}</ButtonGroupContext.Provider>
      </div>
    );
  },
);

ButtonGroup.displayName = 'ButtonGroup';

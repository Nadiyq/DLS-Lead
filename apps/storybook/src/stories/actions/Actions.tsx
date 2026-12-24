import React from 'react';
import { ButtonGroupContext } from '../Button';
import './actions.css';

export type ActionsOrientation = 'horizontal' | 'vertical';
export type ActionsSize = 'm' | 's';
export type ActionsAlign = 'left' | 'center' | 'right' | 'stretch';

export interface ActionsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The main action, a Button. It is filled unless it sets its own variant. */
  primaryAction: React.ReactNode;
  /** The optional second action, a Button. It is outline unless it sets its own variant. */
  secondaryAction?: React.ReactNode;
  /** The primary action is last: on the right, or at the bottom. */
  orientation?: ActionsOrientation;
  /** Size of both buttons and of the gap between them. */
  size?: ActionsSize;
  /** Where the buttons sit in the available width. `stretch` makes them fill it. */
  align?: ActionsAlign;
  className?: string;
}

export const Actions = React.forwardRef<HTMLDivElement, ActionsProps>(
  (
    {
      primaryAction,
      secondaryAction,
      orientation = 'horizontal',
      size = 'm',
      align = 'left',
      className,
      ...props
    },
    ref,
  ) => {
    const primaryContext = React.useMemo(() => ({ variant: 'filled' as const, size }), [size]);
    const secondaryContext = React.useMemo(() => ({ variant: 'outline' as const, size }), [size]);

    return (
      <div
        ref={ref}
        className={['dls-actions', className].filter(Boolean).join(' ')}
        data-orientation={orientation}
        data-size={size}
        data-align={align}
        {...props}
      >
        <ButtonGroupContext.Provider value={secondaryContext}>{secondaryAction}</ButtonGroupContext.Provider>
        <ButtonGroupContext.Provider value={primaryContext}>{primaryAction}</ButtonGroupContext.Provider>
      </div>
    );
  },
);

Actions.displayName = 'Actions';

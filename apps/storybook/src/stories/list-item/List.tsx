import React from 'react';
import './list.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export interface ListProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const List = React.forwardRef<HTMLDivElement, ListProps>(
  // Rows are native buttons in the tab order, so the default role is a plain
  // group. Pass role="listbox" only when every row is a role="option".
  ({ children, className, role = 'group', ...rest }, ref) => {
    return (
      <div
        {...rest}
        ref={ref}
        className={['dls-list', className].filter(Boolean).join(' ')}
        role={role}
      >
        {children}
      </div>
    );
  },
);

List.displayName = 'List';

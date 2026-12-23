/**
 * Table context for stories that show table cells on their own.
 *
 * TableCell and TableHeaderCell render role="cell" / role="columnheader",
 * which are only valid inside a row of a table. Each child becomes one row.
 */
import React from 'react';

export interface TableContextProps {
  children: React.ReactNode;
  /** Gap between rows in px */
  gap?: number;
  width?: number;
}

export const TableContext = ({ children, gap = 0, width }: TableContextProps) => (
  <div role="table" aria-label="Example" style={{ display: 'flex', flexDirection: 'column', gap, width }}>
    {React.Children.map(children, (child) => <div role="row">{child}</div>)}
  </div>
);

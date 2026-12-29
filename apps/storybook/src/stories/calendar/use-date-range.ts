import React from 'react';
import { isSameDay, stripTime } from './calendar-dates';

/** Days a click would add to the range. Closed on the side of the pointer, open towards the range. */
interface RangePreview {
  from: Date;
  to: Date;
  closed: 'start' | 'end';
}

export interface RangeDay {
  date: Date;
  /** Column in the week: 0 to 6 */
  column: number;
  /** Close the strip on the first and last day of the month, for grids without days of other months */
  closeMonth?: boolean;
}

/** How a day looks in a range. The strip and the preview are closed where a week, a month or the range ends. */
export function getRangeDayProps(
  { date, column, closeMonth }: RangeDay,
  start?: Date | null,
  end?: Date | null,
  preview?: RangePreview | null,
) {
  const day = stripTime(date);
  const isStart = start ? isSameDay(day, start) : false;
  const isEnd = end ? isSameDay(day, end) : false;
  const highlight = Boolean(start && end && !isSameDay(start, end) && day >= stripTime(start) && day <= stripTime(end));
  const inPreview = Boolean(preview && !highlight && day >= preview.from && day <= preview.to);

  const firstOfMonth = closeMonth && day.getDate() === 1;
  const lastOfMonth = closeMonth && new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1).getDate() === 1;
  const opens = column === 0 || firstOfMonth
    || (highlight ? isStart : inPreview && preview?.closed === 'start' && isSameDay(day, preview.from));
  const closes = column === 6 || lastOfMonth
    || (highlight ? isEnd : inPreview && preview?.closed === 'end' && isSameDay(day, preview.to));
  const edge: 'start' | 'end' | 'both' | undefined =
    !(highlight || inPreview) ? undefined : opens && closes ? 'both' : opens ? 'start' : closes ? 'end' : undefined;

  return { selected: isStart || isEnd, highlight, preview: inPreview, edge };
}

const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

interface DateRangeOptions {
  startDate?: Date | null;
  endDate?: Date | null;
  onRangeChange?: (start: Date | null, end: Date | null) => void;
}

/**
 * Picks a range with two clicks, shared by CalendarRange and CalendarPeriods. With a finished range the first
 * click moves the start and keeps the end, if it still comes after it. The second click moves the end.
 */
export function useDateRange({ startDate, endDate, onRangeChange }: DateRangeOptions) {
  const start = startDate ? stripTime(startDate) : null;
  const end = endDate ? stripTime(endDate) : null;
  const [picking, setPicking] = React.useState<'start' | 'end'>(start && !end ? 'end' : 'start');
  const [hovered, setHovered] = React.useState<Date | null>(null);

  const pick = (date: Date) => {
    if (picking === 'start') {
      onRangeChange?.(date, end && date <= end ? endDate ?? null : null);
      setPicking('end');
    } else if (start && date < start) {
      onRangeChange?.(date, null);
    } else {
      onRangeChange?.(startDate ?? null, date);
      setPicking('start');
    }
  };

  let preview: RangePreview | null = null;
  if (hovered && start && picking === 'end' && hovered > (end ?? start)) {
    preview = { from: addDays(end ?? start, 1), to: hovered, closed: 'end' };
  } else if (hovered && start && end && picking === 'start' && hovered < start) {
    preview = { from: hovered, to: addDays(start, -1), closed: 'start' };
  }

  return {
    dayProps: (day: RangeDay) => ({
      ...getRangeDayProps(day, start, end, preview),
      onClick: () => pick(day.date),
      onMouseEnter: () => setHovered(day.date),
      onFocus: () => setHovered(day.date),
    }),
    clearPreview: () => setHovered(null),
    restart: () => setPicking('start'),
  };
}

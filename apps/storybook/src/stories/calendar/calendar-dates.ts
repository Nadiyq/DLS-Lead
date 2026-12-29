/** Date helpers shared by Calendar, CalendarRange and CalendarPeriods. */

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** First day of the week: 0 = Sunday, 1 = Monday */
export type WeekStart = 0 | 1;

export interface DateLimits {
  /** Minimum selectable date */
  min?: Date;
  /** Maximum selectable date */
  max?: Date;
  /** Closes single days, for example weekends. Return true for a day that cannot be picked. */
  isDateDisabled?: (date: Date) => boolean;
}

export function getWeekdays(weekStartsOn: WeekStart = 0): string[] {
  return [...WEEKDAY_LABELS.slice(weekStartsOn), ...WEEKDAY_LABELS.slice(0, weekStartsOn)];
}

export function stripTime(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function isSameDay(a: Date, b: Date): boolean {
  return stripTime(a).getTime() === stripTime(b).getTime();
}

/** Between start and end, without the two ends */
export function isInRange(date: Date, start?: Date | null, end?: Date | null): boolean {
  if (!start || !end) return false;
  const day = stripTime(date);
  return day > stripTime(start) && day < stripTime(end);
}

export function isDateClosed(date: Date, { min, max, isDateDisabled }: DateLimits): boolean {
  const day = stripTime(date);
  if (min && day < stripTime(min)) return true;
  if (max && day > stripTime(max)) return true;
  return isDateDisabled?.(day) ?? false;
}

/** The days of a month, completed to full weeks with days of the months around it */
export function getCalendarDays(year: number, month: number, weekStartsOn: WeekStart = 0): { date: Date; outside: boolean }[] {
  const lead = (new Date(year, month, 1).getDay() - weekStartsOn + 7) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Math.ceil((lead + daysInMonth) / 7) * 7;
  return Array.from({ length: cells }, (_, i) => {
    const day = i - lead + 1;
    return { date: new Date(year, month, day), outside: day < 1 || day > daysInMonth };
  });
}

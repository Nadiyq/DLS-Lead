import React from 'react';
import { Divider } from '../divider/Divider';
import { Dropdown } from '../dropdown/Dropdown';
import { Tabs } from '../tabs/Tabs';
import './calendar-footer.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type TimePeriod = 'AM' | 'PM';

/** Footer props that every calendar accepts */
export interface CalendarFooterOptions {
  /** Show hour and minute in the footer */
  showTimePicker?: boolean;
  /** 12-hour clock with AM and PM. Turn it off for a 24-hour clock. */
  amPm?: boolean;
  /** Selected hour: 01 to 12, or 00 to 23 without AM and PM */
  hour?: string;
  /** Selected minute: 00 to 59 */
  minute?: string;
  /** AM or PM */
  period?: TimePeriod;
  /** Called when time changes */
  onTimeChange?: (hour: string, minute: string, period: TimePeriod) => void;
  /** Buttons in the footer, usually Cancel and Confirm */
  footer?: React.ReactNode;
}

export interface CalendarFooterProps extends CalendarFooterOptions {
  /** Vertical puts the buttons under the time, horizontal puts everything in one row */
  orientation: 'vertical' | 'horizontal';
}

/* ---------------------------------------------------------------------------
   Helpers
   --------------------------------------------------------------------------- */

const numberOptions = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => {
    const value = String(from + i).padStart(2, '0');
    return { value, label: value };
  });

const HOURS_12 = numberOptions(1, 12);
const HOURS_24 = numberOptions(0, 23);
const MINUTES = numberOptions(0, 59);

const PERIOD_ITEMS = [
  { value: 'AM', label: 'AM' },
  { value: 'PM', label: 'PM' },
];

/* ---------------------------------------------------------------------------
   Component. Internal: products set it through the props of a calendar.
   --------------------------------------------------------------------------- */

export const CalendarFooter = ({
  orientation,
  showTimePicker = false,
  amPm = true,
  hour = '09',
  minute = '15',
  period = 'AM',
  onTimeChange,
  footer,
}: CalendarFooterProps) => {
  if (!showTimePicker && !footer) return null;

  const time = showTimePicker && (
    <div className="dls-calendar-footer__time-picker">
      <Dropdown
        options={amPm ? HOURS_12 : HOURS_24}
        value={hour}
        onChange={(value) => onTimeChange?.(value, minute, period)}
        className="dls-calendar-footer__time-field"
      />
      <span className="dls-calendar-footer__separator">:</span>
      <Dropdown
        options={MINUTES}
        value={minute}
        onChange={(value) => onTimeChange?.(hour, value, period)}
        className="dls-calendar-footer__time-field"
      />
      {amPm && (
        <Tabs
          items={PERIOD_ITEMS}
          value={period}
          onChange={(value) => onTimeChange?.(hour, minute, value as TimePeriod)}
          type="pill"
        />
      )}
    </div>
  );
  const actions = footer && <div className="dls-calendar-footer__actions">{footer}</div>;

  return (
    <div className="dls-calendar-footer" data-orientation={orientation}>
      {orientation === 'horizontal' ? (
        <>
          <Divider />
          <div className="dls-calendar-footer__controls">{time}{actions}</div>
        </>
      ) : (
        <>
          {time}
          {actions && <Divider />}
          {actions}
        </>
      )}
    </div>
  );
};

CalendarFooter.displayName = 'CalendarFooter';

import React from 'react';
import { ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon } from 'lucide-react';
import { CalendarDay, formatDayLabel } from './CalendarDay';
import { CalendarFooter } from './CalendarFooter';
import type { CalendarFooterOptions } from './CalendarFooter';
import { getCalendarDays, getWeekdays, isDateClosed, isInRange, isSameDay, MONTH_NAMES } from './calendar-dates';
import type { DateLimits } from './calendar-dates';
import './calendar-range.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type CalendarRangeOrientation = 'horizontal' | 'vertical';

export type { TimePeriod } from './CalendarFooter';

export interface CalendarRangeProps extends DateLimits, CalendarFooterOptions {
  /** Range start date */
  startDate?: Date | null;
  /** Range end date */
  endDate?: Date | null;
  /** Called when range changes */
  onRangeChange?: (start: Date | null, end: Date | null) => void;
  /** Today override */
  today?: Date;
  /** Months side by side, or one under the other */
  orientation?: CalendarRangeOrientation;
  /** First day of the week: 0 = Sunday, 1 = Monday */
  weekStartsOn?: 0 | 1;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Helpers
   --------------------------------------------------------------------------- */

function addMonths(year: number, month: number, delta: number) {
  let m = month + delta;
  let y = year;
  while (m < 0) { m += 12; y--; }
  while (m > 11) { m -= 12; y++; }
  return { year: y, month: m };
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const CalendarRange = React.forwardRef<HTMLDivElement, CalendarRangeProps>(
  (
    {
      startDate,
      endDate,
      onRangeChange,
      today: todayProp,
      min,
      max,
      isDateDisabled,
      orientation = 'horizontal',
      weekStartsOn = 0,
      className,
      ...footerOptions
    },
    ref,
  ) => {
    const today = todayProp || new Date();
    const [leftYear, setLeftYear] = React.useState(startDate?.getFullYear() ?? today.getFullYear());
    const [leftMonth, setLeftMonth] = React.useState(startDate?.getMonth() ?? today.getMonth());

    // Right panel is always the next month
    const right = addMonths(leftYear, leftMonth, 1);

    const [picking, setPicking] = React.useState<'start' | 'end'>('start');

    const navigateLeft = (delta: number) => {
      const next = addMonths(leftYear, leftMonth, delta);
      setLeftYear(next.year);
      setLeftMonth(next.month);
    };

    const handleDayClick = (date: Date) => {
      if (picking === 'start') {
        onRangeChange?.(date, null);
        setPicking('end');
      } else {
        if (startDate && date < startDate) {
          // Clicked before start — restart
          onRangeChange?.(date, null);
          setPicking('end');
        } else {
          onRangeChange?.(startDate ?? null, date);
          setPicking('start');
        }
      }
    };

    const weekdays = getWeekdays(weekStartsOn);

    const renderMonth = (year: number, month: number, showPrev: boolean, showNext: boolean) => {
      const days = getCalendarDays(year, month, weekStartsOn);

      return (
        <div className="dls-calendar-range__month">
          <div className="dls-calendar-range__header">
            <button
              type="button"
              className="dls-calendar-range__nav"
              data-hidden={!showPrev || undefined}
              disabled={!showPrev}
              onClick={() => navigateLeft(-1)}
              aria-label="Previous month"
            >
              <ChevronLeftIcon aria-hidden="true" />
            </button>
            <span className="dls-calendar-range__month-title">
              {MONTH_NAMES[month]} {year}
            </span>
            <button
              type="button"
              className="dls-calendar-range__nav"
              data-hidden={!showNext || undefined}
              disabled={!showNext}
              onClick={() => navigateLeft(1)}
              aria-label="Next month"
            >
              <ChevronRightIcon aria-hidden="true" />
            </button>
          </div>

          <div className="dls-calendar-range__weekdays">
            {weekdays.map(wd => (
              <span key={wd} className="dls-calendar-range__weekday">{wd}</span>
            ))}
          </div>

          <div className="dls-calendar-range__grid">
            {days.map(({ date, outside }, i) => {
              // Two months are on screen, so a day of the other month would show twice
              if (outside) return <span key={i} />;

              const isStart = startDate ? isSameDay(date, startDate) : false;
              const isEnd = endDate ? isSameDay(date, endDate) : false;
              const inRange = isInRange(date, startDate, endDate);

              return (
                <CalendarDay
                  key={i}
                  label={date.getDate()}
                  disabled={isDateClosed(date, { min, max, isDateDisabled })}
                  today={isSameDay(date, today)}
                  selected={isStart || isEnd}
                  highlight={inRange}
                  aria-label={formatDayLabel(date)}
                  onClick={() => handleDayClick(date)}
                />
              );
            })}
          </div>
        </div>
      );
    };

    return (
      <div
        ref={ref}
        className={['dls-calendar-range', className].filter(Boolean).join(' ')}
        data-orientation={orientation}
      >
        <div className="dls-calendar-range__panels">
          {renderMonth(leftYear, leftMonth, true, false)}
          {renderMonth(right.year, right.month, false, true)}
        </div>

        <CalendarFooter orientation={orientation} {...footerOptions} />
      </div>
    );
  },
);

CalendarRange.displayName = 'CalendarRange';

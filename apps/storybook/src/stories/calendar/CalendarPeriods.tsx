import React from 'react';
import { CalendarDay, formatDayLabel } from './CalendarDay';
import { CalendarFooter } from './CalendarFooter';
import type { CalendarFooterOptions } from './CalendarFooter';
import { getCalendarDays, getWeekdays, isDateClosed, isInRange, isSameDay, MONTH_NAMES } from './calendar-dates';
import type { DateLimits } from './calendar-dates';
import { ListItem } from '../list-item/ListItem';
import './calendar-periods.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export interface PeriodOption {
  /** Unique key */
  value: string;
  /** Display label */
  label: string;
  /** Start date for this period */
  startDate?: Date;
  /** End date for this period */
  endDate?: Date;
}

export interface CalendarPeriodsProps extends DateLimits, CalendarFooterOptions {
  /** Preset period options */
  periods: PeriodOption[];
  /** Currently selected period value */
  selectedPeriod?: string;
  /** Called when a period is selected */
  onPeriodChange?: (value: string, start?: Date, end?: Date) => void;
  /** Range start date (for custom selection) */
  startDate?: Date | null;
  /** Range end date */
  endDate?: Date | null;
  /** Called when date range changes via calendar click */
  onRangeChange?: (start: Date | null, end: Date | null) => void;
  /** Today override */
  today?: Date;
  /** First day of week: 0 = Sunday, 1 = Monday */
  weekStartsOn?: 0 | 1;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const CalendarPeriods = React.forwardRef<HTMLDivElement, CalendarPeriodsProps>(
  (
    {
      periods,
      selectedPeriod,
      onPeriodChange,
      startDate,
      endDate,
      onRangeChange,
      today: todayProp,
      min,
      max,
      isDateDisabled,
      weekStartsOn = 0,
      className,
      ...footerOptions
    },
    ref,
  ) => {
    const today = todayProp || new Date();
    const [picking, setPicking] = React.useState<'start' | 'end'>('start');

    // Display two months: current and next based on startDate or today
    const baseYear = startDate?.getFullYear() ?? today.getFullYear();
    const baseMonth = startDate?.getMonth() ?? today.getMonth();
    const month1 = { year: baseYear, month: baseMonth };
    const month2Year = baseMonth === 11 ? baseYear + 1 : baseYear;
    const month2Month = baseMonth === 11 ? 0 : baseMonth + 1;
    const month2 = { year: month2Year, month: month2Month };

    const weekdays = getWeekdays(weekStartsOn);

    const handleDayClick = (date: Date) => {
      if (picking === 'start') {
        onRangeChange?.(date, null);
        setPicking('end');
      } else {
        if (startDate && date < startDate) {
          onRangeChange?.(date, null);
          setPicking('end');
        } else {
          onRangeChange?.(startDate ?? null, date);
          setPicking('start');
        }
      }
    };

    const handlePeriodClick = (period: PeriodOption) => {
      onPeriodChange?.(period.value, period.startDate, period.endDate);
      setPicking('start');
    };

    const renderMonthGrid = (year: number, month: number) => {
      const days = getCalendarDays(year, month, weekStartsOn);
      return (
        <div className="dls-calendar-periods__month">
          <div className="dls-calendar-periods__month-header">
            <span className="dls-calendar-periods__month-title">
              {MONTH_NAMES[month]} {year}
            </span>
          </div>
          <div className="dls-calendar-periods__grid">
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
        className={['dls-calendar-periods', className].filter(Boolean).join(' ')}
      >
        {/* Sidebar — period presets */}
        <div className="dls-calendar-periods__sidebar">
          {periods.map(period => (
            <ListItem
              key={period.value}
              type="text"
              text={period.label}
              selected={selectedPeriod === period.value}
              onClick={() => handlePeriodClick(period)}
            />
          ))}
        </div>

        {/* Right — calendars */}
        <div className="dls-calendar-periods__right">
          <div className="dls-calendar-periods__dates">
            {/* Shared weekday header */}
            <div className="dls-calendar-periods__weekdays">
              {weekdays.map(wd => (
                <span key={wd} className="dls-calendar-periods__weekday">{wd}</span>
              ))}
            </div>

            {renderMonthGrid(month1.year, month1.month)}
            {renderMonthGrid(month2.year, month2.month)}
          </div>

          <CalendarFooter orientation="vertical" {...footerOptions} />
        </div>
      </div>
    );
  },
);

CalendarPeriods.displayName = 'CalendarPeriods';

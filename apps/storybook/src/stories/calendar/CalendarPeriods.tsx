import React from 'react';
import { ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon } from 'lucide-react';
import { CalendarDay, formatDayLabel } from './CalendarDay';
import { CalendarFooter } from './CalendarFooter';
import type { CalendarFooterOptions } from './CalendarFooter';
import { addMonths, getCalendarDays, getWeekdays, isDateClosed, isSameDay, MONTH_NAMES } from './calendar-dates';
import type { DateLimits } from './calendar-dates';
import { useDateRange } from './use-date-range';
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
    const range = useDateRange({ startDate, endDate, onRangeChange });

    // Two months in a row. They stay in place while a range is picked and follow a start date that is not on screen.
    const monthOf = (date: Date) => ({ year: date.getFullYear(), month: date.getMonth() });
    const [month1, setMonth1] = React.useState(() => monthOf(startDate ?? today));
    const month2 = addMonths(month1.year, month1.month, 1);
    const [followed, setFollowed] = React.useState(startDate?.getTime());
    if (startDate?.getTime() !== followed) {
      setFollowed(startDate?.getTime());
      const start = startDate && monthOf(startDate);
      if (start && ![month1, month2].some(({ year, month }) => year === start.year && month === start.month)) setMonth1(start);
    }

    const weekdays = getWeekdays(weekStartsOn);

    const handlePeriodClick = (period: PeriodOption) => {
      onPeriodChange?.(period.value, period.startDate, period.endDate);
      range.restart();
    };

    const renderMonthGrid = ({ year, month }: { year: number; month: number }, showNav = false) => {
      const days = getCalendarDays(year, month, weekStartsOn);
      return (
        <div className="dls-calendar-periods__month">
          <div className="dls-calendar-periods__month-header">
            <span className="dls-calendar-periods__month-title">
              {MONTH_NAMES[month]} {year}
            </span>
            {showNav && (
              <>
                <button type="button" className="dls-calendar-periods__nav" onClick={() => setMonth1(addMonths(year, month, -1))} aria-label="Previous month">
                  <ChevronLeftIcon aria-hidden="true" />
                </button>
                <button type="button" className="dls-calendar-periods__nav" onClick={() => setMonth1(addMonths(year, month, 1))} aria-label="Next month">
                  <ChevronRightIcon aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          <div className="dls-calendar-periods__grid" onMouseLeave={range.clearPreview} onBlur={range.clearPreview}>
            {days.map(({ date, outside }, i) => {
              // Two months are on screen, so a day of the other month would show twice
              if (outside) return <span key={i} />;

              return (
                <CalendarDay
                  key={i}
                  label={date.getDate()}
                  disabled={isDateClosed(date, { min, max, isDateDisabled })}
                  today={isSameDay(date, today)}
                  aria-label={formatDayLabel(date)}
                  {...range.dayProps({ date, column: i % 7, closeMonth: true })}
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

            {renderMonthGrid(month1, true)}
            {renderMonthGrid(month2)}
          </div>

          <CalendarFooter orientation="vertical" {...footerOptions} />
        </div>
      </div>
    );
  },
);

CalendarPeriods.displayName = 'CalendarPeriods';

import React from 'react';
import { ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon } from 'lucide-react';
import { CalendarDay, formatDayLabel } from './CalendarDay';
import { CalendarFooter } from './CalendarFooter';
import type { CalendarFooterOptions } from './CalendarFooter';
import { getCalendarDays, getWeekdays, isDateClosed, isInRange, isSameDay, MONTH_NAMES } from './calendar-dates';
import type { DateLimits } from './calendar-dates';
import { Dropdown } from '../dropdown/Dropdown';
import './calendar.css';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type CalendarView = 'date' | 'month' | 'year';

export interface CalendarProps extends DateLimits, CalendarFooterOptions {
  /** Currently selected date */
  value?: Date;
  /** For range mode: end date */
  valueEnd?: Date;
  /** Called when a date is selected */
  onSelect?: (date: Date) => void;
  /** Month being viewed (controlled) */
  month?: Date;
  /** Called when month changes via navigation */
  onMonthChange?: (date: Date) => void;
  /** View type: date grid, month picker, or year picker */
  view?: CalendarView;
  /** Called when view changes (e.g. clicking month title) */
  onViewChange?: (view: CalendarView) => void;
  /** Month and year lists in place of the title, to reach a far date fast */
  monthYearSelector?: boolean;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Helpers
   --------------------------------------------------------------------------- */

const MONTH_OPTIONS = MONTH_NAMES.map((name, i) => ({ value: String(i), label: name.slice(0, 3) }));

/** Returns the start year for a 16-year range block containing the given year */
function getYearRangeStart(year: number): number {
  return Math.floor(year / 16) * 16;
}

/** Years in the list: up to the limits, or 100 years back and 10 ahead. The year on screen is always there. */
function getYearOptions(shown: number, min?: Date, max?: Date) {
  const thisYear = new Date().getFullYear();
  const from = Math.min(min?.getFullYear() ?? thisYear - 100, shown);
  const to = Math.max(max?.getFullYear() ?? thisYear + 10, shown);
  return Array.from({ length: to - from + 1 }, (_, i) => {
    const year = String(to - i);
    return { value: year, label: year };
  });
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      value,
      valueEnd,
      onSelect,
      month: monthProp,
      onMonthChange,
      min,
      max,
      isDateDisabled,
      view: viewProp,
      onViewChange,
      monthYearSelector = false,
      className,
      ...footerOptions
    },
    ref,
  ) => {
    const today = new Date();

    // Controlled vs uncontrolled view
    const [internalView, setInternalView] = React.useState<CalendarView>('date');
    const view = viewProp ?? internalView;
    const changeView = (v: CalendarView) => {
      if (!viewProp) setInternalView(v);
      onViewChange?.(v);
    };

    // Controlled vs uncontrolled month
    const [internalMonth, setInternalMonth] = React.useState<Date>(
      () => monthProp ?? value ?? today,
    );

    const displayDate = monthProp ?? internalMonth;
    const displayYear = displayDate.getFullYear();
    const displayMonth = displayDate.getMonth();

    const navigateMonth = (delta: number) => {
      let newMonth = displayMonth + delta;
      let newYear = displayYear;
      if (newMonth < 0) {
        newMonth = 11;
        newYear--;
      }
      if (newMonth > 11) {
        newMonth = 0;
        newYear++;
      }
      const next = new Date(newYear, newMonth, 1);
      if (!monthProp) setInternalMonth(next);
      onMonthChange?.(next);
    };

    const navigateYear = (delta: number) => {
      const next = new Date(displayYear + delta, displayMonth, 1);
      if (!monthProp) setInternalMonth(next);
      onMonthChange?.(next);
    };

    const navigateYearRange = (delta: number) => {
      const next = new Date(displayYear + delta * 16, displayMonth, 1);
      if (!monthProp) setInternalMonth(next);
      onMonthChange?.(next);
    };

    const showMonth = (year: number, month: number) => {
      const next = new Date(year, month, 1);
      if (!monthProp) setInternalMonth(next);
      onMonthChange?.(next);
    };

    // The two dates may come in any order
    const [rangeStart, rangeEnd] = value && valueEnd && value > valueEnd ? [valueEnd, value] : [value, valueEnd];

    const handleDayClick = (date: Date) => {
      onSelect?.(date);
    };

    const handleMonthClick = (monthIndex: number) => {
      const next = new Date(displayYear, monthIndex, 1);
      if (!monthProp) setInternalMonth(next);
      onMonthChange?.(next);
      changeView('date');
    };

    const handleYearClick = (year: number) => {
      const next = new Date(year, displayMonth, 1);
      if (!monthProp) setInternalMonth(next);
      onMonthChange?.(next);
      changeView('month');
    };

    /* ---- Date view ---- */
    if (view === 'date') {
      const days = getCalendarDays(displayYear, displayMonth);
      const titleText = `${MONTH_NAMES[displayMonth]} ${displayYear}`;

      return (
        <div
          ref={ref}
          className={['dls-calendar', className].filter(Boolean).join(' ')}
        >
          <div className="dls-calendar__header">
            <button
              type="button"
              className="dls-calendar__nav"
              onClick={() => navigateMonth(-1)}
              aria-label="Previous month"
            >
              <ChevronLeftIcon aria-hidden="true" />
            </button>
            {monthYearSelector ? (
              <div className="dls-calendar__month-year-selector">
                <Dropdown
                  options={MONTH_OPTIONS}
                  value={String(displayMonth)}
                  onChange={(month) => showMonth(displayYear, Number(month))}
                />
                <Dropdown
                  options={getYearOptions(displayYear, min, max)}
                  value={String(displayYear)}
                  onChange={(year) => showMonth(Number(year), displayMonth)}
                />
              </div>
            ) : (
              <button
                type="button"
                className="dls-calendar__title"
                onClick={() => changeView('month')}
                aria-label="Select month"
              >
                {titleText}
              </button>
            )}
            <button
              type="button"
              className="dls-calendar__nav"
              onClick={() => navigateMonth(1)}
              aria-label="Next month"
            >
              <ChevronRightIcon aria-hidden="true" />
            </button>
          </div>

          <div className="dls-calendar__weekdays">
            {getWeekdays().map((wd) => (
              <span key={wd} className="dls-calendar__weekday">
                {wd}
              </span>
            ))}
          </div>

          <div className="dls-calendar__grid">
            {days.map(({ date, outside }, i) => {
              const isToday = isSameDay(date, today);
              const isSelected =
                (value ? isSameDay(date, value) : false) ||
                (valueEnd ? isSameDay(date, valueEnd) : false);
              const inRange = isInRange(date, rangeStart, rangeEnd);
              const disabled = isDateClosed(date, { min, max, isDateDisabled });

              return (
                <CalendarDay
                  key={i}
                  label={date.getDate()}
                  disabled={disabled}
                  today={isToday}
                  selected={isSelected}
                  highlight={inRange}
                  outside={outside}
                  aria-label={formatDayLabel(date)}
                  onClick={() => handleDayClick(date)}
                />
              );
            })}
          </div>

          <CalendarFooter orientation="vertical" {...footerOptions} />
        </div>
      );
    }

    /* ---- Month view ---- */
    if (view === 'month') {
      return (
        <div
          ref={ref}
          className={['dls-calendar', 'dls-calendar--month', className].filter(Boolean).join(' ')}
        >
          <div className="dls-calendar__header">
            <button
              type="button"
              className="dls-calendar__nav"
              onClick={() => navigateYear(-1)}
              aria-label="Previous year"
            >
              <ChevronLeftIcon aria-hidden="true" />
            </button>
            <button
              type="button"
              className="dls-calendar__title"
              onClick={() => changeView('year')}
              aria-label="Select year"
            >
              {displayYear}
            </button>
            <button
              type="button"
              className="dls-calendar__nav"
              onClick={() => navigateYear(1)}
              aria-label="Next year"
            >
              <ChevronRightIcon aria-hidden="true" />
            </button>
          </div>

          <div className="dls-calendar__month-grid">
            {MONTH_NAMES.map((label, i) => {
              const isSelected = value
                ? value.getFullYear() === displayYear && value.getMonth() === i
                : false;
              return (
                <CalendarDay
                  key={i}
                  label={label}
                  selected={isSelected}
                  onClick={() => handleMonthClick(i)}
                />
              );
            })}
          </div>
        </div>
      );
    }

    /* ---- Year view ---- */
    const firstYear = getYearRangeStart(displayYear);
    const lastYear = firstYear + 15;
    const years = Array.from({ length: 16 }, (_, i) => firstYear + i);

    return (
      <div
        ref={ref}
        className={['dls-calendar', 'dls-calendar--year', className].filter(Boolean).join(' ')}
      >
        <div className="dls-calendar__header">
          <button
            type="button"
            className="dls-calendar__nav"
            onClick={() => navigateYearRange(-1)}
            aria-label="Previous year range"
          >
            <ChevronLeftIcon aria-hidden="true" />
          </button>
          <span className="dls-calendar__title">{firstYear}–{lastYear}</span>
          <button
            type="button"
            className="dls-calendar__nav"
            onClick={() => navigateYearRange(1)}
            aria-label="Next year range"
          >
            <ChevronRightIcon aria-hidden="true" />
          </button>
        </div>

        <div className="dls-calendar__year-grid">
          {years.map((year) => {
            const isSelected = value ? value.getFullYear() === year : false;
            return (
              <CalendarDay
                key={year}
                label={year}
                selected={isSelected}
                onClick={() => handleYearClick(year)}
              />
            );
          })}
        </div>
      </div>
    );
  },
);

Calendar.displayName = 'Calendar';

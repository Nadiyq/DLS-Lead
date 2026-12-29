---
name: Calendar
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/calendar/Calendar.tsx
  - apps/storybook/src/stories/calendar/calendar.css
  - tokens/tokens.json
---

# Calendar

## Metadata

- Category: input / date picker
- Views: `date | month | year`

## Overview

Use `Calendar` for date selection. It supports single date, date range highlighting, and closed days, and an optional footer with time and buttons. Used internally by `DateField` and `CalendarRange`.

## Anatomy

- Root
- Header: nav arrows + view title button, or month and year lists
- Date view: weekday headers + day grid
- Month view: month grid
- Year view: year grid
- Footer (optional, date view): time picker and buttons under it
- Date view draws only the weeks the month needs
- Every cell is a `CalendarDay`: 36px wide for days, the full column for months and years

## Tokens Used

- `--dls-color-component-calendar-*`
- `--dls-radius-component-calendar`
- `--dls-spacing-*`

## Props / API

- `value` — selected date
- `valueEnd` — range end date
- `onSelect`
- `month` — displayed month (controlled)
- `onMonthChange`
- `min`, `max`, `isDateDisabled`: limits, and single closed days such as weekends
- `view`, `onViewChange`
- `monthYearSelector`: month and year lists in place of the title, for far dates
- `showTimePicker`, `hour`, `minute`, `period`, `onTimeChange`: time in the footer
- `amPm`: on by default. Turn it off for a 24-hour clock
- `footer`: the buttons, usually Cancel and Confirm

## States

- default
- selected date
- in-range (one strip per week, from start to end)
- today indicator
- outside-month days
- disabled dates (min, max, isDateDisabled)

## Code Example

```tsx
<Calendar value={selectedDate} onSelect={setSelectedDate} />

<Calendar value={date} onSelect={setDate} showTimePicker hour={hour} minute={minute} period={period} onTimeChange={setTime}
  footer={<><Button variant="outline">Cancel</Button><Button variant="filled">Schedule</Button></>} />
```

## Cross-References

- [date-field.md](date-field.md)
- [date-range-field.md](date-range-field.md)

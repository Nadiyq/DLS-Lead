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

Use `Calendar` for date selection. It supports single date, date range highlighting, and min/max constraints. Used internally by `DateField` and `CalendarRange`.

## Anatomy

- Root
- Header: nav arrows + view title button
- Date view: weekday headers + day grid
- Month view: month grid
- Year view: year grid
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
- `min`, `max`
- `view`, `onViewChange`

## States

- default
- selected date
- in-range (between start and end)
- today indicator
- outside-month days
- disabled dates (min/max)

## Code Example

```tsx
<Calendar value={selectedDate} onSelect={setSelectedDate} />
```

## Cross-References

- [date-field.md](date-field.md)
- [date-range-field.md](date-range-field.md)

---
name: CalendarPeriods
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/calendar/CalendarPeriods.tsx
  - apps/storybook/src/stories/calendar/calendar-periods.css
  - tokens/tokens.json
---

# CalendarPeriods

## Metadata

- Category: date picker

## Overview

Use `CalendarPeriods` for preset date-range selection — a sidebar of quick-pick periods (e.g., "Last 7 days") alongside a two-month calendar for custom ranges.

## Anatomy

- Root
- Sidebar: ListItem rows for preset periods
- Right panel: two month grids with weekday headers
- Each month shows only its own days, the other cells stay empty, so no date appears twice
- Arrows next to the first month title change both months
- Footer (optional): time picker and buttons under it

## Tokens Used

- `--dls-color-component-calendar-*`
- `--dls-radius-component-calendar`
- list-item token families

## Props / API

- `periods` — `{ value, label, startDate?, endDate? }[]`
- `selectedPeriod`, `onPeriodChange`
- `startDate`, `endDate`, `onRangeChange`
- `today` — override for today
- `weekStartsOn` — `0` (Sunday) or `1` (Monday)
- `min`, `max`, `isDateDisabled`: limits, and single closed days such as weekends
- `showTimePicker`, `hour`, `minute`, `period`, `onTimeChange`: time in the footer
- `amPm`: on by default. Turn it off for a 24-hour clock
- `footer`: the buttons, usually Cancel and Confirm

## States

- preset period selected
- custom range picking (start, end)
- a range is one strip per week, closed with round corners at the end of every week and month
- while the end is picked, a dashed line shows the days up to the pointer
- in a finished range the next click moves the start and keeps the end, the one after it moves the end
- today marker

## Code Example

```tsx
<CalendarPeriods
  periods={[{ value: "7d", label: "Last 7 days", startDate: weekAgo, endDate: today }]}
  selectedPeriod="7d" onPeriodChange={handlePeriod} />
```

## Cross-References

- [calendar.md](calendar.md)
- [calendar-range.md](calendar-range.md)

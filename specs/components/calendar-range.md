---
name: CalendarRange
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/calendar/CalendarRange.tsx
  - apps/storybook/src/stories/calendar/calendar-range.css
  - tokens/tokens.json
---

# CalendarRange

## Metadata

- Category: date picker
- Orientation: `horizontal | vertical`

## Overview

Use `CalendarRange` for a two-month date range picker. Supports horizontal/vertical orientation, closed days, optional time picker, and a footer actions slot.

## Anatomy

- Root
- Two month panels with nav arrows and day grids
- Each month shows only its own days, the other cells stay empty, so no date appears twice
- Divider between the months when they are side by side
- Footer (optional): time picker + action buttons. In one row when horizontal, stacked when vertical
  - Time picker: hour dropdown, minute dropdown, AM/PM tabs

## Tokens Used

- `--dls-color-component-calendar-*`
- `--dls-radius-component-calendar`

## Props / API

- `startDate`, `endDate`, `onRangeChange`
- `today`
- `min`, `max`, `isDateDisabled`: limits, and single closed days such as weekends
- `orientation` — `horizontal | vertical`, vertical for narrow screens
- `weekStartsOn` — `0` or `1`
- `showTimePicker`, `hour`, `minute`, `period`, `onTimeChange`: time in the footer
- `amPm`: on by default. Turn it off for a 24-hour clock
- `footer`: the buttons, usually Cancel and Confirm

## States

- no selection
- start selected (picking end)
- range selected with highlight
- a range is one strip per week, closed with round corners at the end of every week and month
- while the end is picked, a dashed line shows the days up to the pointer
- in a finished range the next click moves the start and keeps the end, the one after it moves the end
- time picker active

## Code Example

```tsx
<CalendarRange startDate={start} endDate={end} onRangeChange={setRange}
  footer={<><Button variant="outline">Cancel</Button><Button variant="filled">Apply</Button></>} />
```

## Cross-References

- [calendar.md](calendar.md)
- [calendar-periods.md](calendar-periods.md)
- [date-range-field.md](date-range-field.md)

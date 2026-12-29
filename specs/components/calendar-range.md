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

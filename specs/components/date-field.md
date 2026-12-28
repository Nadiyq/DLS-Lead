---
name: DateField
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/date-field/DateField.tsx
  - apps/storybook/src/stories/date-field/date-field.css
  - tokens/tokens.json
---

# DateField

## Metadata

- Category: form input / date picker

## Overview

Use `DateField` for single-date selection with a calendar dropdown. Supports label, hint, error, clearable, and min/max constraints.

## Anatomy

- Root
- Label (optional)
- Trigger button: calendar icon + value text + clear button + chevron
- Calendar dropdown (when open)
- Hint / error row (optional)

## Tokens Used

- `--dls-color-component-input-*`
- `--dls-radius-component-input`
- `--dls-state-focus-ring-color`
- `--dls-color-intent-danger-*`

## Props / API

- `value` — display string
- `selectedDate` — Date object for calendar
- `onDateSelect`
- `placeholder`
- `label`, `hint`, `error`
- `clearable`, `onClear`
- `min`, `max`
- `disabled`

## States

- empty (placeholder)
- filled
- open (calendar visible)
- error
- disabled

## Code Example

```tsx
<DateField label="Start date" value="Mar 18, 2026" selectedDate={date} onDateSelect={setDate} clearable />
```

## Cross-References

- [calendar.md](calendar.md)
- [date-range-field.md](date-range-field.md)
- [text-field.md](text-field.md)

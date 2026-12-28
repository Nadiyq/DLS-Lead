---
name: DateRangeField
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/date-range-field/DateRangeField.tsx
  - apps/storybook/src/stories/date-range-field/date-range-field.css
  - tokens/tokens.json
---

# DateRangeField

## Metadata

- Category: form input / date range picker

## Overview

Use `DateRangeField` for selecting a start–end date range. Composed of two `DateField` triggers with a shared calendar dropdown.

## Anatomy

- Root
- Label (optional)
- Row: start DateField + separator + end DateField
- Calendar dropdown (when a field is active)
- Hint / error row (optional)

## Tokens Used

- `--dls-color-component-input-*`
- `--dls-radius-component-input`
- `--dls-color-intent-danger-*`

## Props / API

- `startValue`, `endValue` — display strings
- `startDate`, `endDate` — Date objects
- `onStartDateSelect`, `onEndDateSelect`
- `startPlaceholder`, `endPlaceholder`
- `label`, `hint`, `error`
- `min`, `max`
- `disabled`

## States

- empty
- partially filled (one date set)
- filled
- field-active (start or end focused)
- error
- disabled

## Code Example

```tsx
<DateRangeField label="Period" startValue="Mar 1, 2026" endValue="Mar 31, 2026" />
```

## Cross-References

- [date-field.md](date-field.md)
- [calendar.md](calendar.md)

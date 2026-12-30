---
name: CheckboxCard
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/checkbox/CheckboxCard.tsx
  - apps/storybook/src/stories/checkbox/checkbox-card.css
  - tokens/tokens.json
---

# CheckboxCard

## Metadata

- Category: form control / card

## Overview

Use `CheckboxCard` for card-style checkbox selections — a bordered box wrapping a `Checkbox` with label and description.

## Anatomy

- Root (role="group"; the embedded native input is the control)
- Embedded Checkbox
- Text block: label + description

## Tokens Used

- `--dls-radius-component-toggle-box`
- `--dls-color-intent-neutral-subtle` (checked background)
- `--dls-state-hover-overlay`, `--dls-state-pressed-overlay` (tint on the whole card)
- `--dls-state-focus-ring-color`

## Props / API

- `checked`
- `disabled`
- `label`
- `description`
- `textPosition` — `right | left`
- `onChange`
- `name`, `value`

## States

- unchecked
- checked
- hover and pressed, on the whole card
- disabled
- focus-visible, ring around the card

## Code Example

```tsx
<CheckboxCard label="Email alerts" description="Get notified on new activity" checked={emailAlerts} onChange={setEmailAlerts} />
```

## Cross-References

- [checkbox.md](checkbox.md)
- [radiobutton-card.md](radiobutton-card.md)
- [switcher-card.md](switcher-card.md)

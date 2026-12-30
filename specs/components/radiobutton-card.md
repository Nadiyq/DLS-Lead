---
name: RadiobuttonCard
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/radiobutton/RadiobuttonCard.tsx
  - apps/storybook/src/stories/radiobutton/radiobutton-card.css
  - tokens/tokens.json
---

# RadiobuttonCard

## Metadata

- Category: form control / card

## Overview

Use `RadiobuttonCard` for card-style radio selections — a bordered box wrapping a `Radiobutton` with label and description.

## Anatomy

- Root (role="group"; the embedded native input is the control)
- Embedded Radiobutton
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
<RadiobuttonCard label="Annual" description="Save 20%" checked={billing === 'annual'} onChange={() => setBilling('annual')} />
```

## Cross-References

- [radiobutton.md](radiobutton.md)
- [checkbox-card.md](checkbox-card.md)
- [switcher-card.md](switcher-card.md)

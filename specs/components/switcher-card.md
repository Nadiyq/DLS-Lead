---
name: SwitcherCard
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/switcher/SwitcherCard.tsx
  - apps/storybook/src/stories/switcher/switcher-card.css
  - tokens/tokens.json
---

# SwitcherCard

## Metadata

- Category: form control / card

## Overview

Use `SwitcherCard` for card-style toggle selections — a bordered card wrapping a `Switcher` with label and description.

## Anatomy

- Root (role="group"; the embedded native input is the control)
- Embedded Switcher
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
<SwitcherCard label="Dark mode" description="Use dark theme" checked={darkMode} onChange={setDarkMode} />
```

## Cross-References

- [switcher.md](switcher.md)
- [radiobutton-card.md](radiobutton-card.md)
- [checkbox-card.md](checkbox-card.md)

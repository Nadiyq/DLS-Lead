---
name: Switcher
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/switcher/Switcher.tsx
  - apps/storybook/src/stories/switcher/switcher.css
  - tokens/tokens.json
---

# Switcher

## Metadata

- Category: form control

## Overview

Use `Switcher` for on/off toggles. Renders as a native checkbox with `role="switch"`. Supports label, description, and text position.

Do not use it for multi-option selection; use `Checkbox` or `Radiobutton` for that.

## Anatomy

- Root (label)
- Hidden native input (role="switch")
- Track with sliding toggle circle
- Text block: label + optional description

## Tokens Used

- `--dls-color-intent-neutral-subtle` (unchecked track)
- `--dls-color-intent-neutral-base` (checked track)
- `--dls-radius-component-switcher`
- `--dls-state-focus-ring-color`

## Props / API

- `checked`
- `disabled`
- `label`
- `description`
- `textPosition` — `right | left`
- `onChange`
- `name`, `value`
- `aria-label` or `aria-labelledby` — required when there is no visible `label`
- `aria-describedby`

## States

- unchecked
- checked
- disabled
- hover and pressed
- focus-visible

## Code Example

```tsx
<Switcher label="Notifications" checked={enabled} onChange={setEnabled} />
```

## Cross-References

- [switcher-card.md](switcher-card.md)
- [checkbox.md](checkbox.md)

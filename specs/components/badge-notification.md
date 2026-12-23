---
name: BadgeNotification
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/badge/notification/BadgeNotification.tsx
  - tokens/tokens.json
---

# BadgeNotification

## Metadata

- Category: status / notification
- Variants: none, always filled with the danger color
- Sizes: `xs | s | m | l`, default `xs`

## Overview

Use `BadgeNotification` for high-attention notification markers, especially
when positioned on the top-right corner of an icon button, notification
button, avatar, or compact control.

Use `BadgeCounter` for ordinary numeric counters and totals. Use `Badge`
for passive status labels.

## Anatomy

- Root badge, which grows with the number
- Optional numeric text for `s`, `m`, and `l`

## Tokens Used

- `--dls-color-intent-danger-base`
- `--dls-color-intent-danger-on-base`
- `--dls-radius-component-badge`
- `--dls-spacing-*`
- `--dls-text-avatar-*`
- `--dls-font-*`

## Props / API

- `value`
- `max`
- `size`
- `className`
- Standard span attributes such as `title` and `aria-live`

## States

- default

`BadgeNotification` is informational; it does not define hover, pressed,
disabled, selected, or focus states.

## Figma Mapping

- The Figma set is `badge-notification`.
- `size` maps to `size`. `xs` is a dot and ignores `value`.
- Figma `text` maps to React `value`.
- React `max` has no Figma counterpart. It controls overflow display
  such as `99+`.

## Accessibility

- Root is a `<span>` and is not keyboard focusable.
- `xs` is dot-only; if the dot communicates state, the consuming control
  must provide the accessible context, for example
  `aria-label="2 unread notifications"` on the notification button.
- Dynamic count updates should be announced by the consuming surface
  with `aria-live="polite"` when needed.

## Code Example

```tsx
<BadgeNotification />
```

```tsx
<BadgeNotification
  size="m"
  value={2}
/>
```

## Cross-References

- [badge.md](badge.md)
- [badge-counter.md](badge-counter.md)

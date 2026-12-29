---
name: BadgeCounter
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/badge/counter/BadgeCounter.tsx
  - tokens/tokens.json
---

# BadgeCounter

## Metadata

- Category: status / metadata
- Variants: `filled | soft | ghost`
- Intents: `neutral | primary | info | success | warning | danger`
- One size: 20px high, grows with the number

## Overview

Use `BadgeCounter` for compact numeric counters in navigation, tabs,
sidebar menu items, and data-total summaries.

Use the `primary` intent for counts that belong to the person, such as work
assigned to them.

Do not use it for passive text labels, editable filters, or status text.
Use `Badge` for labels, `BadgeNotification` for unread marks on icons and avatars, and
`ChipRegular` or `FilterChip` for interactive pills.

## Anatomy

- Root numeric badge container
- Numeric text derived from `value`

## Tokens Used

- `color.component.badge.*`
- `--dls-color-intent-*`
- `--dls-radius-component-badge-counter`
- `--dls-spacing-*`
- `--dls-text-*`
- `--dls-font-*`

## Props / API

- `value`
- `max`
- `variant`
- `intent`
- `className`
- Standard span attributes such as `aria-label`, `title`, and `aria-live`

## States

- default
- visual variant state

`BadgeCounter` is informational; it does not define hover, pressed,
disabled, selected, or focus states.

## Figma Mapping

- The Figma set is `badge-counter`.
- `variant` maps to `variant`, `intent` maps to `intent`.
- Figma `text` maps to React `value`.
- React `max` has no Figma counterpart; it controls overflow display
  such as `99+`.

## Accessibility

- Root is a `<span>` and is not keyboard focusable.
- Visible numeric text is read as plain text by default.
- Add `aria-label` when the count needs context, for example
  `aria-label="5 unread messages"`.
- Dynamic count updates should be announced by the consuming surface
  with `aria-live="polite"` when needed.

## Code Example

```tsx
<BadgeCounter value={5} intent="danger" variant="filled" />
```

```tsx
<BadgeCounter
  value={128}
  max={99}
  intent="info"
  variant="ghost"
  aria-label="99 or more unread updates"
/>
```

## Cross-References

- [badge-notification.md](badge-notification.md)
- [badge.md](badge.md)
- [sidebar-item.md](sidebar-item.md)
- [tabs.md](tabs.md)

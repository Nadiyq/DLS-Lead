# BadgeNotification / badge-notification

Also known as: indicator, notification dot, unread badge, red dot

Category: status / notification
Figma component set: badge-notification
React: <BadgeNotification>
Spec: specs/components/badge-notification.md
TSX: apps/storybook/src/stories/badge/notification/BadgeNotification.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/components-badge-notification--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6478-4120

--------------------------------------------
## State implementation contract

BadgeNotification is informational and does not define interactive hover,
pressed, focus, selected, or disabled states.

In code:
- Visual variation is controlled by `data-size`.
- Count overflow is computed from `value` and `max`.
- The root stays a passive `<span>`.
--------------------------------------------

## Purpose

High-attention mark for unread or new states. Place it on
top-right corners of notification icons, icon buttons, avatars, or other
compact controls when the UI needs a strong attention signal.

## Use when

- Marking a notification icon or button as needing attention.
- Showing a compact unread count over an icon.
- Showing dot-only attention state with `size="xs"`.
- The notification signal is more urgent than an ordinary count.

## Do NOT use for

- Ordinary item totals or tab counts -> use BadgeCounter.
- Passive status labels -> use Badge.
- Editable filters or selectable values -> use ChipRegular or FilterChip.
- Long text or helper copy -> use Text.

## Figma -> Code mapping

| Figma property | React prop | Values |
|---|---|---|
| size | size | xs, s, m, l |
| text | value | numeric value |
| component set | React component | fixed: BadgeNotification |

Notes:
- The color is always danger, in Figma and in code.
- `xs` is a dot, so `value` is ignored at `size="xs"`.
- React `max` has no Figma property. It controls overflow display, for
  example `value={100}` with `max={99}` renders `99+`.

## Anatomy

1. Root filled badge, which grows with the number: `<span class="dls-badge-notification">`.
2. Optional numeric text derived from `value` and `max`.

## Props / API

- value number, optional. Numeric value to display. Ignored visually at
  `size="xs"`.
- max number, optional. Default: 99. Values above max render as `{max}+`.
- size BadgeNotificationSize, optional. Default: xs.
  Values: xs, s, m, l.
- className string, optional. Additional root class.
- Standard span attributes are allowed for metadata and announcements,
  such as `title` and `aria-live`. Put the accessible notification label
  on the parent control rather than on the passive badge span.

## Tokens used

- --dls-color-intent-danger-base
- --dls-color-intent-danger-on-base
- --dls-font-family
- --dls-font-weight-semibold
- --dls-radius-component-badge
- --dls-spacing-0-5
- --dls-spacing-1
- --dls-spacing-1-5
- --dls-spacing-2
- --dls-spacing-4
- --dls-spacing-6
- --dls-spacing-8
- --dls-text-avatar-2xs-font-size
- --dls-text-avatar-2xs-line-height
- --dls-text-avatar-3xs-font-size
- --dls-text-avatar-3xs-line-height

Lookup order: L4 component -> L2 semantic/intent -> primitive aliases
through token definitions. Do not reference raw hex values in component
CSS.

## States

### Figma representation

Figma shows the `badge-notification` component set in four sizes:
`xs`, `s`, `m`, and `l`. The canonical set is node 6478:4120.

### Code implementation

BadgeNotification exposes:
- `data-size="xs | s | m | l"`

No hover, active, disabled, selected, or focus states are defined because
BadgeNotification is not interactive.

### Per-size behavior

- xs -> 8px dot, no visible text.
- s -> 16px high, 8px corners, 10px semibold numeric text.
- m -> 24px high, 8px corners, 12px semibold numeric text.
- l -> 32px high, 8px corners, 12px semibold numeric text.

## Accessibility contract

- Root is a `<span>` and is not keyboard focusable.
- The visible number is exposed as plain text by default.
- Dots without a number should get accessible meaning from the consuming
  control, for example a notification button label.
- Put the accessible notification label on the parent control when the
  count needs context, for example `aria-label="2 unread notifications"`
  on the notification button.
- Dynamic count updates should be announced by the consuming surface
  with `aria-live="polite"` when needed.
- Do not place interactive controls inside BadgeNotification.

## Composition rules

- Place on the top-right corner of icon buttons, notification buttons,
  avatars, or compact notification targets.
- Prefer `size="xs"` for dot-only urgency.
- Prefer `BadgeCounter` for less urgent counters, menu totals, or tab
  totals.
- Do not use BadgeNotification as a standalone status label.

## Known deviations from system rules

None.

## Known accessibility gaps

None.

## Code example

```tsx
<BadgeNotification />
```

```tsx
<BadgeNotification
  value={2}
  size="m"
/>
```

```tsx
<BadgeNotification value={128} max={99} size="l" />
```

## Cross-references

- specs/components/badge-notification.md
- specs/components/badge-counter.md
- specs/components/badge.md
- specs/foundations/accessibility.md
- specs/tokens/token-reference.md

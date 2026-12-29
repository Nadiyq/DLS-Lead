---
name: Iconography
category: foundation
status: active
read_when:
  - icon_decision
  - action_component
  - navigation_component
source_of_truth:
  - CLAUDE.md
  - tokens/tokens.json
  - tokens/tokens.css
  - apps/storybook/src/stories/
---

# Iconography

## Overview

DLS-Lead product UI uses `lucide-react` icons. Icons inherit size and color from the component slot whenever possible.

## Icon Source

- Use `lucide-react`.
- Import icons with an `Icon` suffix alias, for example `Settings as SettingsIcon`.
- Do not introduce a second icon library.
- Do not hand-roll SVG icons for ordinary product UI.

## Line Weight

Every icon has the line weight that belongs to its size, in Figma and in code. No exceptions for a component, state or variant.

| Icon | Line | Figma variable | Token |
|---:|---:|---|---|
| 12px | 1px | `stroke-12` | `--dls-icon-stroke-12` |
| 16px | 1.33px | `stroke-16` | `--dls-icon-stroke-16` |
| 24px | 2px | `stroke-24` | `--dls-icon-stroke-24` |

In Figma, bind the stroke of every icon to the variable for its size. In code, do nothing.

Lucide draws on a 24px grid and scales the line with the icon, so its default `strokeWidth` of `2` already renders these values. The tokens are rendered pixels: do not pass them to `strokeWidth` or `stroke-width` on a scaled icon, because the line is then scaled twice.

Larger icons exist only in Avatar (20, 32, 40, 48, 80) and Spinner (20, 32). They keep the same proportion, the icon size divided by 12: 1.67, 2.67, 3.33, 4 and 6.67px. In Figma these are plain numbers, because there are no variables for them. Do not add other sizes.

## Figma: `icon-slot`

`icon-slot` (page Icons, `6961:4055`) is a Figma-only component: one Lucide icon at a fixed size with the matching line weight. React has no counterpart. Pass a `lucide-react` icon to the parent component, which sets its size and color.

| Figma `size` | Icon | Line |
|---|---:|---:|
| `xs` | 12px | 1px |
| `s` (default) | 16px | 1.33px |
| `m` | 24px | 2px |

- `change-icon` picks the icon. Use the Lucide icon with the same name in code.
- The color starts as `text/secondary`. In code the icon inherits `currentColor`.
- Use it only for an icon placed on its own in a slot. A component with its own icon property swaps the icon directly, without `icon-slot` in between.
- For an icon on a colored shape use [IconShape](../components/icon-shape.md), for a done mark [Checkmark](../components/checkmark.md), and for something to click [Button](../components/button.md) with `iconOnly`.
- It has no manifest or snapshot, because `figma:sync-status` compares Figma with a React component.

Examples: `apps/storybook/src/stories/foundations/Icons.stories.tsx`, the same as the Figma playground.

## Size Rules

- Dense controls usually use 16px icons.
- Small metadata or compact inline UI may use 12px icons when already documented by the component.
- Larger empty states or illustrations may use 24px icons.
- Do not pass one-off inline `size` or `color` props when the component slot controls those values.

## Color Rules

- Icons used as text companions inherit `currentColor`.
- Icons on filled controls use the same foreground token as the label.
- Status icons use the matching intent text token.
- Disabled icons use `--dls-color-text-disabled`.

## Accessibility Rules

- Decorative icons are hidden from assistive tech.
- Icon-only buttons must provide `aria-label`.
- Status icons must not be the only signifier of status.

## Never Do This

- Add custom SVG path constants for product UI.
- Mix icon stroke widths within one control.
- Color icons with raw hex values.
- Use an icon where a text label is required for comprehension.

## Cross-References

- [accessibility.md](accessibility.md)
- [color.md](color.md)
- [../components/button.md](../components/button.md)


---
name: Composition Rules
category: pattern
status: active
read_when:
  - building_screen
  - composing_components
  - editing_component_css
related:
  - ../session-start.md
  - ../tokens/token-reference.md
---

# Composition Rules

## Core Policy

Build from existing DLS components and tokens. Do not introduce visual one-offs when the library already defines a pattern.

## Component-First Workflow

1. Check whether a DLS component already exists.
2. Compose existing components before building anything new.
3. If the system lacks the needed component or variant, stop and ask instead of improvising.

## Token Rules

- Prefer Layer 4 component tokens in component CSS.
- Fall back to Layer 2 semantic tokens when no Layer 4 token exists.
- Use Layer 3 state tokens for hover, press, focus, and disabled behavior.
- Do not use Layer 1 primitives directly in component CSS.

## Attribute Model

Dynamic styling should use:

- `data-variant`
- `data-intent`
- `data-size`
- native states like `:disabled` and `:focus-visible`

Do not encode states with class names like `.is-active` or `.has-error`.

## Dropdown / Menu Rule

All dropdowns, menus, context menus, select popovers, and similar list-based flyouts are composed with:

- `List`
- `ListItem`

Every visible row inside these surfaces should be a `ListItem`, not custom row markup.

## Icon Rule

Use `lucide-react` icons only. Do not hand-roll SVG icons for product UI.

## State Rule

- Hover must be guarded for disabled controls.
- Focus styling uses `:focus-visible` and the focus ring token.
- Transparent variants use overlay tokens for hover and pressed.
- Filled and soft variants use the state layer's OKLCH shifts when the component already does.

## Layout Rule

- Use spacing tokens for gaps, padding, and section rhythm.
- Use card, list, table, empty-state, and other structural primitives instead of styling raw containers ad hoc.
- In tables and rows, everything aligns left except numbers, which align right. Badges align left on one shared edge. See [data-table.md, Alignment](data-table.md#alignment).
- A title with a description under it has a gap of at least 2px (`--dls-spacing-0-5`), never 0. This covers a person or company next to an avatar, row text and captions. See the recipe below.
- Related content should be grouped through proximity, shared surface treatment, and consistent alignment.

## Recipe: Avatar With Title And Description

Use it for a person, company or comment: `Avatar`, then `Text` with `title` and `description`.

| Part | Value |
|---|---|
| Gap between title and description | at least 2px (`--dls-spacing-0-5`), never 0 |
| In React | `Text`, `ListItem`, `TableCell`, `SidebarItem` and `Card` already use 4px (`--dls-spacing-1`). Do not override it. |
| In Figma | bind the gap of the text frame to the spacing variable `0,5` or larger |
| Vertical alignment | centered on the avatar; aligned to the top when the description is a longer text, such as a comment |

## Theming Rule

Theme by remapping semantic tokens. Do not bake dark-mode logic into individual component variants unless the token system explicitly requires it.

## Stop-And-Ask Cases

- Missing component
- Missing documented variant
- Missing token family
- Unclear component choice between two existing patterns

## Cross-References

- [component-selection.md](component-selection.md)
- [../foundations/color.md](../foundations/color.md)
- [../foundations/spacing.md](../foundations/spacing.md)

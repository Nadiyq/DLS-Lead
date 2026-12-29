---
name: IconShape
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/icon-shape/IconShape.tsx
  - apps/storybook/src/stories/icon-shape/icon-shape.css
  - tokens/tokens.json
---

# IconShape

## Metadata

- Category: icon container
- Intents: `primary | success | warning | danger | info | neutral`
- Sizes: `m | s | xs`

## Overview

Use `IconShape` for semantic icon badges — a colored background shape around an icon. Sizes map to 40px, 32px, and 24px.

Do not use it for user/entity representations; use `Avatar` for that.

## Anatomy

- Root (colored shape)
- Icon child (SVG from lucide-react)

## Tokens Used

- `--dls-color-intent-*`
- `--dls-radius-component-icon-shape` (`m`, `s`)
- `--dls-radius-component-icon-shape-xs` (`xs`)

## Props / API

- `intent` — default `neutral`
- `size` — default `m`
- `children` — icon element. In Figma this is `change-icon`.

## States

- static (display only, varies by intent)

## Choosing intent and size

- One color per meaning: `success` for done, `warning` for soon, `danger` for failed, `info` for good to know, `neutral` for no status.
- Items that are equally important share one intent, for example a list of product highlights in `primary`.
- `m` for messages and empty states, `s` for lists with a title and detail, `xs` for dense one-line rows.

Examples: story `UseCases`, the same as the Figma playground.

## Code Example

```tsx
<IconShape intent="success" size="m"><CheckIcon /></IconShape>
```

## Cross-References

- [avatar.md](avatar.md)
- [checkmark.md](checkmark.md)

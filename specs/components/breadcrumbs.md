---
name: Breadcrumbs
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/breadcrumbs/Breadcrumbs.tsx
  - apps/storybook/src/stories/breadcrumbs/breadcrumbs.css
  - tokens/tokens.json
---

# Breadcrumbs

## Metadata

- Category: navigation
- Item types: `regular | dropdown | more | current`

## Overview

Use `Breadcrumbs` for hierarchical page navigation. The last item is typically `current`.

## Anatomy

- Root (`<nav>` with `<ol>`)
- Breadcrumb items (links, buttons, or current text)
- Separators between items (default: chevron)

A path that does not fit wraps between items.

## Tokens Used

- `--dls-color-text-*`
- `--dls-radius-component-breadcrumb`
- `--dls-spacing-*`

## Props / API

- `items` — array of `BreadcrumbItem` (type, label, href, onClick)
- `separator` — custom separator element (default: ChevronRight)
- `aria-label` — landmark name (default: `Breadcrumb`); set a unique one when a page has several

Item types:
- `regular` — clickable link
- `dropdown` — opens a menu with the other pages on the same level
- `more` — opens a menu with the hidden middle levels
- `current` — non-interactive current page

`dropdown` and `more` announce a menu (`aria-haspopup="menu"`). Render it with `ContextMenu` and pass `open` on the item, so screen readers hear whether it is showing.

For a slash separator, pass the Lucide icon: `import { Slash as SlashIcon } from 'lucide-react'`.

## States

- default
- hover / focus on links: darker text, medium weight
- current page (non-interactive)

## Code Example

```tsx
<Breadcrumbs items={[
  { label: "Home", href: "/" },
  { type: "dropdown", label: "Projects", href: "/projects" },
  { type: "current", label: "Design system" },
]} />
```

## Cross-References

- [../patterns/component-selection.md](../patterns/component-selection.md)

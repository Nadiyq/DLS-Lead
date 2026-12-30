---
name: Pagination
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/pagination/Pagination.tsx
  - apps/storybook/src/stories/pagination/pagination.css
  - tokens/tokens.json
---

# Pagination

## Metadata

- Category: navigation
- Variants: `bordered | borderless`
- Arrow types: `previous | next`

## Overview

Use `Pagination` for navigating paged data. It shows the page numbers with skipped pages in between, Previous and Next, and an optional page size on the left. For slides or steps without numbers, use `PaginationDots`.

## Anatomy

- Root (`<nav>`)
- Page size, `PaginationItemsPerPage` (optional)
- Previous and Next, `PaginationArrow`
- Page numbers, `PaginationPage`
- Skipped pages: an ellipsis as plain text, because it cannot be clicked

## Tokens Used

- `--dls-radius-component-pagination`
- `--dls-radius-component-input` (page size box)
- `--dls-color-border-subtle` (line on top)
- `--dls-color-border-base` (selected page, page size box)
- `--dls-state-hover-overlay`, `--dls-state-pressed-overlay`, `--dls-state-focus-ring-color`

## Props / API

Pagination:
- `variant` — `bordered | borderless` (default: `bordered`, a line on top)
- `currentPage`, `totalPages`
- `totalItems`, `pageSize`, `pageSizeOptions`
- `onPageChange`, `onPageSizeChange`
- `aria-label` — landmark name (default: `Pagination`); set a unique one when a page has several

PaginationPage:
- `selected`, `disabled`
- `onClick`

PaginationArrow:
- `type` — `previous | next`
- `disabled`, `onClick`

PaginationItemsPerPage:
- `value`, `total`, `options`, `onChange`

## States

- default
- selected page
- disabled: Previous on the first page, Next on the last page

The page size hides when the bar is narrower than 760px.

## Code Example

```tsx
<Pagination currentPage={1} totalPages={10} totalItems={96} pageSize={10} onPageChange={setPage} />
```

## Cross-References

- [table.md](table.md)

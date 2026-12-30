# Pagination

Category: navigation
React: <Pagination>, <PaginationPage>, <PaginationArrow>, <PaginationItemsPerPage>
Spec: specs/components/pagination.md
TSX: apps/storybook/src/stories/pagination/Pagination.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/components-pagination--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=7890-1412

--------------------------------------------
## State implementation contract

Overlay state model. PaginationPage and PaginationArrow are
transparent surfaces (surface-base background). Hover/pressed use overlay tokens.

- Hover: bg → --dls-state-hover-overlay
- Pressed: bg → --dls-state-pressed-overlay
- Focus-visible: ring → --dls-state-focus-ring-color
  (0 0 0 3px box-shadow)
- Selected: border → --dls-color-border-base,
  aria-current="page"
- Disabled: bg → --dls-color-surface-disabled,
  text → --dls-color-text-disabled
--------------------------------------------

## Purpose
Navigate paged data sets. Includes page number buttons with
smart ellipsis, previous/next arrows, and optional
items-per-page selector. Pagination is the full bar. Its parts are
PaginationPage (a number), PaginationArrow (Previous or Next)
and PaginationItemsPerPage (page size).

## Use when
- Paginated data tables.
- Search results with pages.
- Any paged content navigation.

## Do NOT use for
- In-page section navigation → use Tabs.
- Slides or steps without numbers → use PaginationDots.
- Infinite scroll → handle programmatically.
- Step-by-step wizards → use Stepper.

## Figma → Code mapping

### Figma component set: pagination (7890:1412)
| Figma property | React prop | Values / Notes |
|----------------|------------|----------------|
| bordered       | bordered   | Boolean, default true. A line on top. |
| padding        | padding    | Boolean, default true. Off inside a card, so the bar lines up with the content around it. |
| items-per-page | —          | Boolean. In React the page size shows when totalItems and pageSize are set. |
| page-stack     | —          | Boolean. React always shows Previous and Next. |

### Figma component set: pagination-pages (7890:1408)
| Figma property | React prop | Values / Notes |
|----------------|------------|----------------|
| position       | —          | "first" / "middle" / "last" page. React works it out from currentPage and totalPages. "next-previous" is showPages={false}, and what a phone shows. |
| previous, next, page-1 to page-7 | — | Booleans, Figma only. React works out which pages to show. |

Only the page numbers show their settings in the right panel.

### Figma component set: .pagination-page (6115:12644)
| Figma property | React prop | Values / Notes |
|----------------|------------|----------------|
| text           | children   | Page number. |
| selected       | selected   | "false" / "true". |
| state          | —          | Figma-only (normal/hover/focus/pressed/disabled). |

### Figma component set: .pagination-arrow (7870:41672)
| Figma property | React prop | Values / Notes |
|----------------|------------|----------------|
| type           | type       | "previous" / "next". |
| state          | —          | Figma-only (normal/hover/focus/pressed/disabled). |

### Figma component: .pagination-more (6115:12649)
The skipped pages. No properties and no states.

### Figma component: .pagination-items-per-page (6115:12733)
| Figma property | React prop | Values / Notes |
|----------------|------------|----------------|
| value          | value      | Items on one page. |
| total          | total      | Figma holds the whole phrase, "of 500". |

### Code props — PaginationPage
| React prop       | Notes |
|------------------|-------|
| selected         | boolean, default false. |
| disabled         | boolean, default false. |
| onClick          | MouseEventHandler, optional. |
| children         | ReactNode. Page number. |
| className        | string, optional. |

### Code props — PaginationArrow
| React prop       | Notes |
|------------------|-------|
| type             | "previous" | "next", default "previous". |
| disabled         | boolean, default false. |
| onClick          | MouseEventHandler, optional. |
| className        | string, optional. |

### Code props — Pagination (composed)
| React prop       | Notes |
|------------------|-------|
| bordered         | boolean, default true. A line on top. |
| padding          | boolean, default true. Space on the left and right. |
| showPages        | boolean, default true. Page numbers between Previous and Next. |
| currentPage      | number, required (1-based). |
| totalPages       | number, required. |
| totalItems       | number, optional. Enables PaginationItemsPerPage. |
| pageSize         | number, optional. |
| pageSizeOptions  | number[], default [5,10,20,50,100]. |
| onPageChange     | (page: number) => void, optional. |
| onPageSizeChange | (size: number) => void, optional. |
| className        | string, optional. |

### Code props — PaginationItemsPerPage
| React prop       | Notes |
|------------------|-------|
| value            | number, required. |
| total            | number, required. |
| options          | number[], default [5,10,20,50,100]. |
| onChange         | (value: number) => void, optional. |
| className        | string, optional. |

Notes:
- Icons: lucide-react ChevronLeft, ChevronRight, ChevronDown.

## Anatomy
### PaginationPage
<button class="dls-pagination-page"> with the number.
data-selected.

### PaginationArrow
1. Root — <button class="dls-pagination-arrow">. data-type.
2. Icon — <span class="dls-pagination-arrow__icon"> with
   ChevronLeft before "Previous" or ChevronRight after "Next".
3. Label — "Previous" or "Next".

### PaginationItemsPerPage
1. Root — <div class="dls-pagination-items-per-page">.
2. Label — "Items per page".
3. Trigger — <button> with value + ChevronDown icon.
4. Dropdown — <List> with <ListItem> options.
5. Total label — "of {total}".

### Pagination
1. Root — <nav class="dls-pagination" aria-label="Pagination">.
   data-bordered, data-padding.
2. PaginationItemsPerPage — optional, when totalItems + pageSize present.
3. Pages row — <div class="dls-pagination__pages">, flex row
   of PaginationArrow and PaginationPage. Skipped pages are
   <span class="dls-pagination__more">.

## Props / API
See code props tables above.
- PaginationPage, PaginationArrow: ref forwarded to <button>.
- PaginationItemsPerPage: ref forwarded to root <div>.
- Pagination: ref forwarded to <nav>.

## Tokens used
L4 component tokens:
- --dls-radius-component-pagination (page button radius)
- --dls-color-component-pagination-* (L4 color namespace exists)
- --dls-radius-component-input (PaginationItemsPerPage trigger radius)

L2 semantic tokens:
- --dls-color-surface-base (page button bg)
- --dls-color-surface-disabled (disabled bg)
- --dls-color-intent-neutral-text (text color)
- --dls-color-text-disabled (disabled text)
- --dls-color-text-primary (PaginationItemsPerPage text, chevron)
- --dls-color-border-base (selected border, trigger border)
- --dls-color-border-subtle (line on top)

L3 state tokens:
- --dls-state-hover-overlay (hover bg)
- --dls-state-pressed-overlay (pressed bg)
- --dls-state-focus-ring-color (focus ring)

Spacing:
- --dls-spacing-1, --dls-spacing-1-5, --dls-spacing-2,
  --dls-spacing-2-5, --dls-spacing-3, --dls-spacing-4

Typography:
- --dls-font-family, --dls-font-weight-normal
- --dls-text-m-font-size, --dls-text-m-line-height

Shadow:
- --dls-shadow-surface-md (PaginationItemsPerPage dropdown)

## States

### Figma representation
- .pagination-page: selected false / true, state normal / hover /
  focus / pressed / disabled
- .pagination-arrow: type previous / next, the same states

### Code implementation
- :hover:not(:disabled) — overlay hover bg.
- :active:not(:disabled) — overlay pressed bg.
- :focus-visible — box-shadow focus ring.
- [data-selected="true"] — border-base border,
  aria-current="page".
- :disabled — disabled surface + text, pointer-events none.
- PaginationItemsPerPage trigger: transition background-color 100ms.
- PaginationItemsPerPage chevron: transition transform 150ms
  (rotates 180° when open).
- @media (prefers-reduced-motion): transitions disabled.

## Accessibility contract
- PaginationPage and PaginationArrow are native <button>s.
- Selected page has aria-current="page".
- Pagination root is <nav aria-label="Pagination">.
- Previous/next buttons use visible text labels.
- Icons have no aria-label (text provides name).
- Skipped pages ("...") are plain text, hidden from screen
  readers, because they can't be clicked.
- PaginationItemsPerPage trigger has aria-haspopup="listbox",
  aria-expanded and the name "Items per page: {value}".
- Keyboard: standard button Tab/Enter/Space. Dropdown
  closes on Escape + outside click.
- Focus-visible ring on all interactive elements.
- Respects prefers-reduced-motion.

## Composition rules
- Use Pagination for the full composed bar.
- Use PaginationPage standalone only in custom pagination layouts.
- PaginationItemsPerPage appears automatically when totalItems and
  pageSize are provided.
- Set padding={false} inside a card or a section with its own
  padding, so the bar lines up with the content around it.
  Keep it on inside Table, where the cells have padding too.
- PaginationItemsPerPage dropdown uses List + ListItem.
- Container queries on the space inside the bar: below 760px the
  page size hides, below 504px the page numbers hide too and
  Previous and Next stay.

## Known deviations
- L4 pagination color tokens exist in tokens.json, the CSS uses
  semantic tokens. Severity: low.

## Code example
<Pagination
  currentPage={3}
  totalPages={10}
  totalItems={100}
  pageSize={10}
  onPageChange={setPage}
  onPageSizeChange={setPageSize}
/>

<!-- Inside a card, without the line -->
<Pagination
  bordered={false}
  padding={false}
  currentPage={1}
  totalPages={5}
  onPageChange={setPage}
/>

<!-- Standalone PaginationPage -->
<PaginationPage selected>3</PaginationPage>

## Cross-references
- Table (primary pagination consumer)
- List / ListItem (PaginationItemsPerPage dropdown)
- specs/components/pagination.md

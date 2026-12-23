# BookServiceForm

Category: form / template
React: `<BookServiceForm>`
Spec: specs/components/book-service-form.md
TSX: apps/storybook/src/stories/book-service-form/BookServiceForm.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/templates-bookserviceform--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6891-4810

--------------------------------------------
## State implementation contract

This component uses: NONE on the card, which is a static surface.
The card is a static surface. The service select has its own hover, focus and open styling; other states belong to the composed fields and buttons.
See: specs/foundations/motion.md, specs/tokens/motion-tokens.md.
--------------------------------------------

## Purpose

Ready-made booking card with name, email, service and date fields, an optional terms checkbox, and cancel and book actions.

## Use when

- Booking an appointment for one service on one date
- A short reservation request

## Do NOT use for

- General questions → use ContactForm
- Date ranges → compose DateRangeInput with InputField and Button
- Time slots → DateInput picks a day only

## Figma → Code mapping

| Figma property | React prop | Values / Notes |
|---|---|---|
| header | title | Text |
| description | subtitle | Text |
| slot | slotContent | The Figma slot wraps the whole body (fields and footer). In code the fields and footer are built in, and slotContent adds content between them. |

All other React props have no Figma property.
The card shadow is the Figma style `shadow/m`, which maps to `--dls-shadow-surface-md`.

## Anatomy

- Root and card: `.dls-book-service-form`
- Header: title and subtitle
- Fields: `InputField` for name and email, service select with `List` and `ListItem`, `DateInput`, `Checkbox`
- Slot: `slotContent`
- Footer: cancel and book `Button`

## Props / API

- `title`: `string`, default `"Book a service"`. Form title.
- `subtitle`: `string`, default `"Fill out the form below to schedule your appointment."`. Form subtitle.
- `nameLabel`: `string`, default `"Name"`. Name field label.
- `namePlaceholder`: `string`, default `"Enter your full name"`. Name field placeholder.
- `emailLabel`: `string`, default `"Email"`. Email field label.
- `emailPlaceholder`: `string`, default `"my@example.com"`. Email field placeholder.
- `serviceLabel`: `string`, default `"Service"`. Service field label.
- `serviceOptions`: `string[]`. Service options.
- `servicePlaceholder`: `string`, default `"Select a service"`. Service placeholder.
- `dateLabel`: `string`, default `"Date"`. Date field label.
- `checkboxLabel`: `string`, default `"I agree to the terms and conditions"`. Checkbox label.
- `showCheckbox`: `boolean`, default `true`. Show checkbox.
- `cancelLabel`: `string`, default `"Cancel"`. Cancel button label.
- `submitLabel`: `string`, default `"Book now"`. Submit button label.
- `slotContent`: `React.ReactNode`. Extra slot content between form and footer.
- `onCancel`: `() => void`. Called on cancel.
- `onSubmit`: `(data: BookServiceFormData) => void`. Called on submit.
- `className`: `string`.

## Tokens used

- `--dls-color-border-base`
- `--dls-color-border-strong`
- `--dls-color-border-subtle`
- `--dls-color-surface-base`
- `--dls-color-text-placeholder`
- `--dls-color-text-primary`
- `--dls-color-text-secondary`
- `--dls-font-family`
- `--dls-font-weight-normal`
- `--dls-font-weight-semibold`
- `--dls-radius-component-card`
- `--dls-radius-component-input`
- `--dls-shadow-surface-md`
- `--dls-spacing-1`
- `--dls-spacing-1-5`
- `--dls-spacing-10`
- `--dls-spacing-2`
- `--dls-spacing-3`
- `--dls-spacing-4`
- `--dls-spacing-6`
- `--dls-spacing-8`
- `--dls-state-focus-ring-color`
- `--dls-text-2xl-font-size`
- `--dls-text-2xl-line-height`
- `--dls-text-m-font-size`
- `--dls-text-m-line-height`
- `--dls-text-s-font-size`
- `--dls-text-s-line-height`

## States

- :hover (service select)
- :focus-visible (service select)
- [data-placeholder] (service select)
- [data-open] (service chevron)

## Accessibility contract

- The service button is named by its label and current value, and exposes `aria-expanded`.
- Escape or a click outside closes the service list.
- Title is an `h2`; place it under a page-level `h1`.
- The service chevron drops its rotation transition under `prefers-reduced-motion: reduce`.

## Composition rules

- Built from: InputField, DateInput, Checkbox, List, ListItem, Button.
- Do not nest a form template inside another form template, or place a dialog inside it.

## Known deviations

- **data** (high): onSubmit formats the chosen day with toISOString(), which converts local midnight to UTC. In time zones ahead of UTC, such as Kyiv, the submitted date is one day early.
- **semantics** (medium): The fields are not wrapped in a <form>, so Enter does not submit and native validation does not run.
- **composition** (medium): The service field is a hand-built select that opens List and ListItem, not the DLS Dropdown.
- **keyboard** (medium): The service list has no arrow-key navigation. Options are reached with Tab.
- **responsive** (medium): The card has a fixed width (416px) and does not adapt to narrow viewports.

## Code example

```tsx
<BookServiceForm
  serviceOptions={['Oil change', 'Brake inspection']}
  onCancel={goBack}
  onSubmit={({ name, email, service, date, agreed }) =>
    book({ name, email, service, date, agreed })
  }
/>
```

## Cross-references

- [contact-form.md](../components/contact-form.md)
- [input-field.md](../components/input-field.md)
- [date-input.md](../components/date-input.md)
- [dropdown.md](../components/dropdown.md)
- [checkbox.md](../components/checkbox.md)
- [list.md](../components/list.md)
- [list-item.md](../components/list-item.md)
- [button.md](../components/button.md)

---
name: BookServiceForm
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/book-service-form/BookServiceForm.tsx
  - apps/storybook/src/stories/book-service-form/book-service-form.css
  - tokens/tokens.json
---

# BookServiceForm

## Metadata

- Category: form / template
- Types: none
- Variants: none
- Intents: none
- Sizes: none

## Overview

Ready-made booking card with name, email, service and date fields, an optional terms checkbox, and cancel and book actions.

Use it for:

- Booking an appointment for one service on one date
- A short reservation request

Do not use it for:

- General questions → use ContactForm
- Date ranges → compose DateRangeInput with InputField and Button
- Time slots → DateInput picks a day only

## Anatomy

- Root and card: `.dls-book-service-form`
- Header: title and subtitle
- Fields: `InputField` for name and email, service select with `List` and `ListItem`, `DateInput`, `Checkbox`
- Slot: `slotContent`
- Footer: cancel and book `Button`

## Tokens Used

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

Notes:

- `serviceOptions` defaults to Consultation, Haircut, Massage, Facial and Manicure.

## States

- `:hover` (service select)
- `:focus-visible` (service select)
- `[data-placeholder]` (service select)
- `[data-open]` (service chevron)

The card is a static surface. The service select has its own hover, focus and open styling; other states belong to the composed fields and buttons.

## Accessibility

- The service button is named by its label and current value, and exposes `aria-expanded`.
- Escape or a click outside closes the service list.
- Title is an `h2`; place it under a page-level `h1`.
- The service chevron drops its rotation transition under `prefers-reduced-motion: reduce`.

## Known Deviations

- **data** (high): onSubmit formats the chosen day with toISOString(), which converts local midnight to UTC. In time zones ahead of UTC, such as Kyiv, the submitted date is one day early.
- **semantics** (medium): The fields are not wrapped in a <form>, so Enter does not submit and native validation does not run.
- **composition** (medium): The service field is a hand-built select that opens List and ListItem, not the DLS Dropdown.
- **keyboard** (medium): The service list has no arrow-key navigation. Options are reached with Tab.
- **responsive** (medium): The card has a fixed width (416px) and does not adapt to narrow viewports.

## Code Example

```tsx
<BookServiceForm
  serviceOptions={['Oil change', 'Brake inspection']}
  onCancel={goBack}
  onSubmit={({ name, email, service, date, agreed }) =>
    book({ name, email, service, date, agreed })
  }
/>
```

## Cross-References

- [contact-form.md](contact-form.md)
- [input-field.md](input-field.md)
- [date-input.md](date-input.md)
- [dropdown.md](dropdown.md)
- [checkbox.md](checkbox.md)
- [list.md](list.md)
- [list-item.md](list-item.md)
- [button.md](button.md)
- [../patterns/component-selection.md](../patterns/component-selection.md)

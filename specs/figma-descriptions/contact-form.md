# ContactForm

Category: form / template
React: `<ContactForm>`
Spec: specs/components/contact-form.md
TSX: apps/storybook/src/stories/contact-form/ContactForm.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/templates-contactform--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6891-4036

--------------------------------------------
## State implementation contract

This component uses: NONE on the card, which is a static surface.
The card is a static surface. The native topic select has its own focus ring; other states belong to the composed fields and buttons.
See: specs/foundations/motion.md, specs/tokens/motion-tokens.md.
--------------------------------------------

## Purpose

Ready-made contact card with name, email, topic and message fields, an optional opt-in checkbox, and cancel and submit actions.

## Use when

- A contact, support or feedback page
- Messages that should be routed by topic

## Do NOT use for

- Booking a date → use BookServiceForm
- Chat or inbox replies → use MessageComposer
- A form in a modal → compose the fields in Dialog

## Figma → Code mapping

| Figma property | React prop | Values / Notes |
|---|---|---|
| header | title | Text |
| description | subtitle | Text |
| slot | (none) | The Figma slot wraps the whole body. ContactForm builds the fields and footer in and exposes no slot prop. |

All other React props have no Figma property.
The card shadow is the Figma style `shadow/m`, which maps to `--dls-shadow-surface-md`.

## Anatomy

- Root and card: `.dls-contact-form`
- Header: title and subtitle
- Fields: `InputField` for name and email, topic select, `Textarea`, `Checkbox`
- Footer: cancel and submit `Button`

## Props / API

- `title`: `string`, default `"Contact us"`. Form title.
- `subtitle`: `string`, default `"Have a question or feedback? Fill out the form below and we'll get back to you."`. Form subtitle.
- `nameLabel`: `string`, default `"Full name"`. Full name field label.
- `emailLabel`: `string`, default `"Email"`. Email field label.
- `topicLabel`: `string`, default `"Topic"`. Topic field label.
- `topicOptions`: `string[]`. Topic options.
- `messageLabel`: `string`, default `"Message"`. Message field label.
- `messagePlaceholder`: `string`, default `"Type your message here..."`. Message placeholder.
- `checkboxLabel`: `string`, default `"I'd like to receive updates about products and promotions."`. Checkbox label.
- `showCheckbox`: `boolean`, default `true`. Show checkbox.
- `cancelLabel`: `string`, default `"Cancel"`. Cancel button label.
- `submitLabel`: `string`, default `"Submit"`. Submit button label.
- `onCancel`: `() => void`. Called on cancel.
- `onSubmit`: `(data: ContactFormData) => void`. Called on submit.
- `className`: `string`.

## Tokens used

- `--dls-color-border-base`
- `--dls-color-border-strong`
- `--dls-color-border-subtle`
- `--dls-color-surface-base`
- `--dls-color-text-primary`
- `--dls-color-text-secondary`
- `--dls-font-family`
- `--dls-font-weight-normal`
- `--dls-font-weight-semibold`
- `--dls-radius-component-card`
- `--dls-radius-component-input`
- `--dls-shadow-surface-md`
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

- :focus-visible (topic select)

## Accessibility contract

- Every field, including the topic select, has a label tied to its control.
- Title is an `h2`; place it under a page-level `h1`.
- The form has no transitions of its own. The composed fields and buttons carry their own reduced-motion rules.

## Composition rules

- Built from: InputField, Textarea, Checkbox, Button.
- Do not nest a form template inside another form template, or place a dialog inside it.

## Known deviations

- **semantics** (medium): The fields are not wrapped in a <form>, so Enter does not submit and native validation does not run.
- **composition** (medium): The topic field is a native select styled by the form, not the DLS Dropdown.
- **figma-parity** (low): The Figma component has a slot, but the React component has no slotContent prop.
- **figma-parity** (low): The default subtitle differs from the Figma text ("Fill out the form below and we'll get back to you as soon as possible.").
- **responsive** (medium): The card has a fixed width (416px) and does not adapt to narrow viewports.

## Code example

```tsx
<ContactForm
  topicOptions={['Sales', 'Support', 'Press']}
  onCancel={goBack}
  onSubmit={({ name, email, topic, message, optIn }) =>
    send({ name, email, topic, message, optIn })
  }
/>
```

## Cross-references

- [book-service-form.md](../components/book-service-form.md)
- [input-field.md](../components/input-field.md)
- [textarea.md](../components/textarea.md)
- [checkbox.md](../components/checkbox.md)
- [dropdown.md](../components/dropdown.md)
- [button.md](../components/button.md)

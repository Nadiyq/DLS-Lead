---
name: PasswordField
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/password-field/PasswordField.tsx
  - apps/storybook/src/stories/password-field/password-field.css
  - tokens/tokens.json
---

# PasswordField

## Metadata

- Category: form input

## Overview

Use `PasswordField` for passwords and other secrets. The eye button shows or hides the value, so people can check what they typed. It is built on `SlotField`, which gives it the label, messages and states.

## Anatomy

- Root (`SlotField`)
- Label (optional)
- Field: show or hide button + input + clear button
- Hint / error row (optional)

## Tokens Used

- `--dls-color-text-*` for the show or hide button
- `--dls-radius-component-input`
- `--dls-state-focus-ring-color`
- the tokens of `SlotField`

## Props / API

- `label`, `hint`, `error`
- `defaultVisible`: `boolean`, default `false`. Show the value when the field first renders.
- `clearable`, `onClear`
- `disabled`
- standard input HTML attributes, except `type`

## States

- empty
- filled
- filled, visible
- error
- disabled

## Accessibility

- The button is named "Show password" or "Hide password".
- Pass `autoComplete="current-password"` or `"new-password"`, so password managers can help.

## Code Example

```tsx
<PasswordField label="Password" hint="At least 12 characters." autoComplete="new-password" />
```

## Cross-References

- [slot-field.md](slot-field.md)
- [otp-field.md](otp-field.md)

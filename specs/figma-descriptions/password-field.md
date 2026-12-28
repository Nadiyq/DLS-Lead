# PasswordField

Category: form input
React: <PasswordField>
Spec: specs/components/password-field.md
TSX: apps/storybook/src/stories/password-field/PasswordField.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/components-passwordfield--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=7787-26605

## Purpose
Password input. The eye button shows or hides the value.

## Use when
- Sign-in and sign-up forms.
- Changing or confirming a password.

## Do NOT use for
- One-time codes -> use OtpField.
- Text that is not secret -> use TextField.

## Figma -> Code mapping
| Figma property | React prop  | Values / Notes |
|----------------|-------------|----------------|
| state          | (none)      | Visual-only. filled-visible is the value as plain text. |
| text           | value       | The hidden value, shown as dots by the browser. |
| password-text  | value       | The same value as plain text, for filled-visible. |
| placeholder    | placeholder | HTML attribute pass-through. |
| error          | (none)      | In code, derived from the error string. |
| error-text     | error       | Error message. |

## Accessibility contract
- The button is named "Show password" or "Hide password".
- Label, hint and error are tied to the input by SlotField.

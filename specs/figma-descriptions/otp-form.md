# OtpForm

Category: form / template
React: `<OtpForm>`
Spec: specs/components/otp-form.md
TSX: apps/storybook/src/stories/otp-form/OtpForm.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/templates-otpform--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6891-2791

--------------------------------------------
## State implementation contract

This component uses: NONE on the card, which is a static surface.
The card is a static surface. Interactive states belong to the composed OtpInput and Button.
See: specs/foundations/motion.md, specs/tokens/motion-tokens.md.
--------------------------------------------

## Purpose

Ready-made verification card with a one-time code input, a verify button, a resend action, and four layouts.

## Use when

- Verifying an email address or phone number with a one-time code
- A second step after LoginForm or SignupForm

## Do NOT use for

- Entering a password → use LoginForm
- A code input inside a larger form → use OtpInput

## Figma → Code mapping

| Figma property | React prop | Values / Notes |
|---|---|---|
| type | type | 1, 2, 3, 4 |
| header | title | Text |
| description | subtitle | Text |
| slot | slotContent | The Figma slot wraps the whole body (fields and footer). In code the fields and footer are built in, and slotContent adds content between them. |

All other React props have no Figma property.
The card shadow is the Figma style `shadow/m`, which maps to `--dls-shadow-surface-md`.

## Anatomy

- Root: `.dls-otp-form` with `data-type`
- Logo: `.dls-otp-form__logo` (types 3 and 4)
- Card: `.dls-otp-form__card`
- Header: title and subtitle
- Code: `OtpInput` with hint
- Slot: `slotContent`
- Footer: verify `Button` and resend text
- Image panel: `image`, or placeholder text when omitted (types 2 and 4)
- Terms: `.dls-otp-form__terms` (types 3 and 4)

## Layouts

- Type 1: card only
- Type 2: card with an image panel
- Type 3: logo above the card, terms below
- Type 4: logo above a card with an image panel, terms below

## Props / API

- `type`: `"1" | "2" | "3" | "4"`, default `"1"`. Layout type.
- `title`: `string`, default `"Enter verification code"`. Form title.
- `subtitle`: `string`, default `"We sent a 6-digit code to your email."`. Form subtitle.
- `length`: `number`, default `6`. Number of OTP digits.
- `hint`: `string`, default `"Enter the 6-digit code sent to your email."`. OTP input hint text.
- `buttonLabel`: `string`, default `"Verify"`. Button label.
- `resendText`: `React.ReactNode`. Resend text.
- `logo`: `React.ReactNode`. Logo slot (types 3 & 4).
- `image`: `React.ReactNode`. Image slot (types 2 & 4).
- `termsText`: `React.ReactNode`. Terms text (types 3 & 4).
- `slotContent`: `React.ReactNode`. Extra slot content.
- `onVerify`: `(code: string) => void`. Called when verify is clicked.
- `onResend`: `() => void`. Called when resend is clicked.
- `className`: `string`.

## Tokens used

- `--dls-color-border-subtle`
- `--dls-color-surface-base`
- `--dls-color-surface-muted`
- `--dls-color-text-placeholder`
- `--dls-color-text-primary`
- `--dls-color-text-secondary`
- `--dls-font-family`
- `--dls-font-weight-medium`
- `--dls-font-weight-normal`
- `--dls-font-weight-semibold`
- `--dls-radius-component-card`
- `--dls-shadow-surface-md`
- `--dls-spacing-10`
- `--dls-spacing-2`
- `--dls-spacing-4`
- `--dls-spacing-6`
- `--dls-spacing-8`
- `--dls-text-2xl-font-size`
- `--dls-text-2xl-line-height`
- `--dls-text-m-font-size`
- `--dls-text-m-line-height`
- `--dls-text-s-font-size`

## States

- [data-type=1]
- [data-type=2]
- [data-type=3]
- [data-type=4]

## Accessibility contract

- OtpInput names each cell "Digit 1", "Digit 2" and so on.
- Title is an `h2`; place it under a page-level `h1`.
- The form has no transitions of its own. OtpInput and Button carry their own reduced-motion rules.

## Composition rules

- Built from: OtpInput, Button.
- Do not nest a form template inside another form template, or place a dialog inside it.

## Known deviations

- **accessibility** (high): The built-in Resend button resets all styles and has no :focus-visible treatment, so keyboard users cannot see when it is focused.
- **figma-parity** (low): Types 1 and 3 render a 360px card and type 4 a 760px card, while Figma draws them at 416px and 832px. Type 2 matches at 760px.
- **content** (low): The default subtitle and hint always say "6-digit". Pass both when length is not 6.
- **responsive** (medium): The card has a fixed width (360px, or 760px with an image) and does not adapt to narrow viewports.

## Code example

```tsx
<OtpForm
  length={4}
  subtitle="We sent a 4-digit code to your phone."
  hint="Check your messages for the code."
  onVerify={(code) => verify(code)}
  onResend={resendCode}
/>
```

## Cross-references

- [otp-input.md](../components/otp-input.md)
- [login-form.md](../components/login-form.md)
- [signup-form.md](../components/signup-form.md)
- [button.md](../components/button.md)

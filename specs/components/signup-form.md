---
name: SignupForm
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/signup-form/SignupForm.tsx
  - apps/storybook/src/stories/signup-form/signup-form.css
  - tokens/tokens.json
---

# SignupForm

## Metadata

- Category: form / template
- Types: `1 | 2 | 3 | 4`
- Variants: none
- Intents: none
- Sizes: none

## Overview

Ready-made registration card with name, email, password and confirmation fields, a password strength bar, optional social sign-up, and four layouts.

Use it for:

- A registration page or panel with email and password
- Sign-up that should show password strength while typing

Do not use it for:

- Signing in → use LoginForm
- Verification codes → use OtpForm
- Multi-step onboarding → compose TextField, PasswordField and Button directly

## Anatomy

- Root: `.dls-signup` with `data-type`
- Logo: `.dls-signup__logo` (types 3 and 4)
- Card: `.dls-signup__card`
- Header: title and subtitle
- Social button and "or" divider above the fields when `showOrDivider` is set
- Fields: `TextField` for full name and email, `PasswordField` for password and confirm password
- Strength bar: `.dls-signup__strength` with `data-level`
- Slot: `slotContent`
- Footer: primary `Button`, social `Button`, bottom text
- Image panel: `image`, or placeholder text when omitted (types 2 and 4)
- Terms: `.dls-signup__terms` (types 3 and 4)

## Layouts

- Type 1: card only
- Type 2: card with an image panel
- Type 3: logo above the card, terms below
- Type 4: logo above a card with an image panel, terms below

## Tokens Used

- `--dls-color-border-subtle`
- `--dls-color-intent-danger-base`
- `--dls-color-intent-info-base`
- `--dls-color-intent-neutral-base`
- `--dls-color-intent-success-base`
- `--dls-color-intent-warning-base`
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
- `--dls-radius-component-progress-bar`
- `--dls-shadow-surface-md`
- `--dls-spacing-1`
- `--dls-spacing-10`
- `--dls-spacing-2`
- `--dls-spacing-3`
- `--dls-spacing-4`
- `--dls-spacing-6`
- `--dls-spacing-8`
- `--dls-text-2xl-font-size`
- `--dls-text-2xl-line-height`
- `--dls-text-m-font-size`
- `--dls-text-m-line-height`
- `--dls-text-s-font-size`
- `--dls-text-s-line-height`

## Props / API

- `type`: `"1" | "2" | "3" | "4"`, default `"1"`. Layout type.
- `title`: `string`, default `"Create account"`. Form title.
- `subtitle`: `string`, default `"Enter your information below to create your account"`. Form subtitle.
- `logo`: `React.ReactNode`. Logo slot (types 3 & 4).
- `image`: `React.ReactNode`. Image slot (types 2 & 4).
- `primaryButtonLabel`: `string`, default `"Create account"`. Primary button label.
- `showSocialLogin`: `boolean`, default `true`. Show social login button.
- `socialLoginLabel`: `string`, default `"Sign up with Google"`. Social login label.
- `socialLoginIcon`: `React.ReactNode`. Social login icon.
- `showOrDivider`: `boolean`. Show "or" divider (type 3 & 4).
- `showPasswordStrength`: `boolean`, default `true`. Show password strength bar.
- `bottomText`: `React.ReactNode`. Bottom text.
- `termsText`: `React.ReactNode`. Terms text (types 3 & 4).
- `slotContent`: `React.ReactNode`. Extra slot.
- `onSubmit`: `(data: SignupFormData) => void`. Submit handler.
- `className`: `string`.

Notes:

- `showOrDivider` defaults to on for types 3 and 4 and off for types 1 and 2.
- `logo` and `termsText` render only in types 3 and 4; `image` renders only in types 2 and 4.
- Strength counts four checks: 8+ characters, an uppercase letter, a digit and a symbol.

## States

- `[data-type=1]`
- `[data-type=2]`
- `[data-type=3]`
- `[data-type=4]`
- `[data-level=none]` (strength bar)
- `[data-level=weak]` (strength bar)
- `[data-level=fair]` (strength bar)
- `[data-level=good]` (strength bar)
- `[data-level=strong]` (strength bar)

The card is a static surface. The strength bar reflects the typed password; hover, pressed and focus belong to the composed TextField, PasswordField and Button.

## Accessibility

- Every field label is tied to its input by TextField or PasswordField.
- Strength is shown as text as well as color.
- Title is an `h2`; place it under a page-level `h1`.
- The strength segments drop their color transition under `prefers-reduced-motion: reduce`.

## Known Deviations

- **keyboard** (medium): Pressing Enter in a field does not submit. The primary Button renders type="button" and sits outside the <form>, so only clicking or activating the button calls onSubmit.
- **api** (medium): The social Button has no click callback prop, so it renders but cannot trigger a sign-in flow.
- **validation** (medium): The form does not compare password and confirmPassword. The consumer must check them in onSubmit.
- **composition** (low): The strength bar is hand-built, while Figma uses the progress-bar component. ProgressBar should replace it.
- **accessibility** (low): The strength label is not in a live region, so screen readers do not announce changes while typing.
- **api** (low): The default bottomText link points to href="#". Pass bottomText with a real destination.
- **responsive** (medium): The card has a fixed width (416px, or 832px with an image) and does not adapt to narrow viewports.

## Code Example

```tsx
<SignupForm
  type="2"
  image={<img src="/signup.jpg" alt="" />}
  bottomText={<>Already have an account? <a href="/login">Login</a></>}
  onSubmit={({ fullName, email, password, confirmPassword }) =>
    register({ fullName, email, password, confirmPassword })
  }
/>
```

## Cross-References

- [login-form.md](login-form.md)
- [otp-form.md](otp-form.md)
- [text-field.md](text-field.md)
- [button.md](button.md)
- [progress-bar.md](progress-bar.md)
- [../patterns/component-selection.md](../patterns/component-selection.md)

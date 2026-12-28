---
name: LoginForm
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/login-form/LoginForm.tsx
  - apps/storybook/src/stories/login-form/login-form.css
  - tokens/tokens.json
---

# LoginForm

## Metadata

- Category: form / template
- Types: `1 | 2 | 3 | 4`
- Variants: none
- Intents: none
- Sizes: none

## Overview

Ready-made sign-in card with email and password fields, a forgot-password action, optional social login, and four layouts.

Use it for:

- A sign-in page or panel with email and password
- A sign-in page that needs a logo, an image panel or terms text

Do not use it for:

- Registration → use SignupForm
- Verification codes → use OtpForm
- Sign-in inside a modal → compose TextField and Button in Dialog

## Anatomy

- Root: `.dls-login` with `data-type`
- Logo: `.dls-login__logo` (types 3 and 4)
- Card: `.dls-login__card`
- Header: title and subtitle
- Social button and "or" divider above the fields when `showOrDivider` is set
- Fields: `TextField` for email, `PasswordField` for password, plus the forgot-password button
- Slot: `slotContent`
- Footer: primary `Button`, social `Button`, bottom text
- Image panel: `image`, or placeholder text when omitted (types 2 and 4)
- Terms: `.dls-login__terms` (types 3 and 4)

## Layouts

- Type 1: card only
- Type 2: card with an image panel
- Type 3: logo above the card, terms below
- Type 4: logo above a card with an image panel, terms below

## Tokens Used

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
- `--dls-radius-component-button`
- `--dls-radius-component-card`
- `--dls-shadow-surface-md`
- `--dls-spacing-10`
- `--dls-spacing-2`
- `--dls-spacing-3`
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

- `type`: `"1" | "2" | "3" | "4"`, default `"1"`. Layout type.
- `title`: `string`, default `"Login to your account"`. Form title.
- `subtitle`: `string`, default `"Enter your email below to login to your account"`. Form subtitle.
- `logo`: `React.ReactNode`. Logo slot (types 3 & 4).
- `image`: `React.ReactNode`. Image slot (types 2 & 4).
- `showForgotPassword`: `boolean`, default `true`. Show "Forgot password?" link.
- `onForgotPassword`: `() => void`. Forgot password handler.
- `primaryButtonLabel`: `string`, default `"Login"`. Primary button label.
- `showSocialLogin`: `boolean`, default `true`. Show social login button.
- `socialLoginLabel`: `string`, default `"Login with Google"`. Social login button label.
- `socialLoginIcon`: `React.ReactNode`. Social login icon.
- `showOrDivider`: `boolean`. Show "or" divider (type 3).
- `bottomText`: `React.ReactNode`. Bottom text (e.g. "Don't have an account? Sign up").
- `termsText`: `React.ReactNode`. Terms text (types 3 & 4).
- `slotContent`: `React.ReactNode`. Extra slot content.
- `onSubmit`: `(email: string, password: string) => void`. Submit handler.
- `className`: `string`.

Notes:

- `showOrDivider` defaults to on for types 3 and 4 and off for types 1 and 2.
- `logo` and `termsText` render only in types 3 and 4; `image` renders only in types 2 and 4.

## States

- `[data-type=1]`
- `[data-type=2]`
- `[data-type=3]`
- `[data-type=4]`
- `:hover` (forgot-password button)
- `:focus-visible` (forgot-password button)

The card is a static surface. Only the forgot-password text button has its own hover and focus styling; other states belong to the composed TextField and Button.

## Accessibility

- Email and password labels are tied to their inputs by TextField and PasswordField.
- Title is an `h2`; place it under a page-level `h1`.
- The form has no transitions of its own. TextField and Button carry their own reduced-motion rules.

## Known Deviations

- **keyboard** (medium): Pressing Enter in a field does not submit. The primary Button renders type="button" and sits outside the <form>, so only clicking or activating the button calls onSubmit.
- **api** (medium): The social Button has no click callback prop, so it renders but cannot trigger a sign-in flow.
- **api** (low): The default bottomText link points to href="#". Pass bottomText with a real destination.
- **responsive** (medium): The card has a fixed width (416px, or 832px with an image) and does not adapt to narrow viewports.

## Code Example

```tsx
<LoginForm
  type="3"
  logo={<Logo />}
  bottomText={<>Don't have an account? <a href="/signup">Sign up</a></>}
  termsText="By clicking continue, you agree to our Terms of Service"
  onForgotPassword={openReset}
  onSubmit={(email, password) => signIn(email, password)}
/>
```

## Cross-References

- [signup-form.md](signup-form.md)
- [otp-form.md](otp-form.md)
- [text-field.md](text-field.md)
- [button.md](button.md)
- [../patterns/component-selection.md](../patterns/component-selection.md)

# SignupForm

Category: form / template
React: `<SignupForm>`
Spec: specs/components/signup-form.md
TSX: apps/storybook/src/stories/signup-form/SignupForm.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/templates-signupform--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6890-19670

--------------------------------------------
## State implementation contract

This component uses: NONE on the card, which is a static surface.
The card is a static surface. The strength bar reflects the typed password; hover, pressed and focus belong to the composed TextField, PasswordField and Button.
See: specs/foundations/motion.md, specs/tokens/motion-tokens.md.
--------------------------------------------

## Purpose

Ready-made registration card with name, email, password and confirmation fields, a password strength bar, optional social sign-up, and four layouts.

## Use when

- A registration page or panel with email and password
- Sign-up that should show password strength while typing

## Do NOT use for

- Signing in → use LoginForm
- Verification codes → use OtpForm
- Multi-step onboarding → compose TextField, PasswordField and Button directly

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

## Tokens used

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

## States

- [data-type=1]
- [data-type=2]
- [data-type=3]
- [data-type=4]
- [data-level=none] (strength bar)
- [data-level=weak] (strength bar)
- [data-level=fair] (strength bar)
- [data-level=good] (strength bar)
- [data-level=strong] (strength bar)

## Accessibility contract

- Every field label is tied to its input by TextField or PasswordField.
- Strength is shown as text as well as color.
- Title is an `h2`; place it under a page-level `h1`.
- The strength segments drop their color transition under `prefers-reduced-motion: reduce`.

## Composition rules

- Built from: TextField, PasswordField, Button.
- Do not nest a form template inside another form template, or place a dialog inside it.

## Known deviations

- **keyboard** (medium): Pressing Enter in a field does not submit. The primary Button renders type="button" and sits outside the <form>, so only clicking or activating the button calls onSubmit.
- **api** (medium): The social Button has no click callback prop, so it renders but cannot trigger a sign-in flow.
- **validation** (medium): The form does not compare password and confirmPassword. The consumer must check them in onSubmit.
- **composition** (low): The strength bar is hand-built, while Figma uses the progress-bar component. ProgressBar should replace it.
- **accessibility** (low): The strength label is not in a live region, so screen readers do not announce changes while typing.
- **api** (low): The default bottomText link points to href="#". Pass bottomText with a real destination.
- **responsive** (medium): The card has a fixed width (416px, or 832px with an image) and does not adapt to narrow viewports.

## Code example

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

## Cross-references

- [login-form.md](../components/login-form.md)
- [otp-form.md](../components/otp-form.md)
- [text-field.md](../components/text-field.md)
- [button.md](../components/button.md)
- [progress-bar.md](../components/progress-bar.md)

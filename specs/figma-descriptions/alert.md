# Alert

Category: feedback
React: <Alert>
Spec: specs/components/alert.md
TSX: apps/storybook/src/stories/Alert.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/components-alert--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=201-5623

--------------------------------------------
## State implementation contract

Alert is a passive, persistent inline status message. It has no
interactive root states. Visual variation is controlled by intent,
size, and slot presence.

- Root: `role="alert"` for warning and danger, `role="status"` for the
  other intents
- Intent colors: bg/fg/border -> `--dls-color-component-alert-*`
- Radius: `--dls-radius-component-alert`
- Typography: title semibold, description normal
- Icon: decorative leading slot, hidden from assistive technology
- Actions: optional primary and secondary Button
- Motion: none
--------------------------------------------

## Purpose

Displays important inline messages that inform users about system
status, required actions, warnings, errors, or successful outcomes.
Use Alert when the message affects the user's current workflow but
should not block the page.

## Use when

- Communicating the result of an action.
- Showing important system status or contextual guidance.
- Warning about a risk while allowing work to continue.
- Explaining an error or failure that needs attention.
- Presenting one directly related action to resolve the message.

## Do NOT use for

- Temporary notifications that disappear automatically - use Toast when
  available.
- Blocking confirmations - use AlertDialog or Dialog.
- Long-form instructional content.
- Marketing or promotional messages.
- Compact status labels - use Badge.
- Passive progress - use ProgressBar.

## Figma -> Code mapping

### Figma component set: alert (201:5623)

| Figma property | React prop | Values / Notes |
|---|---|---|
| size | size | m, s. |
| intent | intent | neutral, primary, info, success, warning, danger. |
| icon | - | Shows or hides the icon. In React, leave `icon` out. |
| change-icon | icon | Icon swap, lucide-react icons. |
| title | - | Shows or hides the title. In React, leave `title` out. |
| title-text | title | Text. |
| description | - | Shows or hides the text. In React, leave `description` out. |
| description-text | description | Text. |
| slot | - | Shows or hides the slot. |
| slot-content | children | Progress or a short list. |
| actions | - | Shows or hides the buttons. In React, leave both actions out. |
| actions (nested) | primaryAction, secondaryAction | The `actions` instance: button texts, and a switch for the secondary button. |
| - | className | Code-only root class extension. |

Notes:
- Figma examples are fixed-width 364px. Code is fluid width.
- Buttons have the same size as the alert.

## Anatomy

1. Root - `<div class="dls-alert">`, role `alert` or `status`.
2. Icon slot - optional leading decorative icon.
3. Body - contains the text and the optional slot.
4. Text - semibold title and normal description.
5. Slot - optional `children` under the text.
6. Actions - optional primary and secondary button.

## Props / API

- intent       AlertIntent, optional. Default `neutral`.
  Values: neutral, primary, info, success, warning, danger.
- size         AlertSize, optional. Default `m`.
  Values: m, s.
- icon         ReactNode, optional. Leading decorative icon.
- title        string, optional. Alert title.
- description  string, optional. Supporting alert copy.
- children     ReactNode, optional. Content under the text.
- primaryAction    ReactNode, optional. Main Button.
- secondaryAction  ReactNode, optional. Second Button.
- className    string, optional. Additional root class.
- Ref forwarded to root `<div>`.
- Extends `React.HTMLAttributes<HTMLDivElement>` for root attributes.

## Tokens used

L4 component tokens:
- --dls-color-component-alert-neutral-bg
- --dls-color-component-alert-neutral-fg
- --dls-color-component-alert-neutral-border
- --dls-color-component-alert-primary-bg
- --dls-color-component-alert-primary-fg
- --dls-color-component-alert-primary-border
- --dls-color-component-alert-info-bg
- --dls-color-component-alert-info-fg
- --dls-color-component-alert-info-border
- --dls-color-component-alert-success-bg
- --dls-color-component-alert-success-fg
- --dls-color-component-alert-success-border
- --dls-color-component-alert-warning-bg
- --dls-color-component-alert-warning-fg
- --dls-color-component-alert-warning-border
- --dls-color-component-alert-danger-bg
- --dls-color-component-alert-danger-fg
- --dls-color-component-alert-danger-border
- --dls-radius-component-alert

Foundation tokens:
- --dls-font-family
- --dls-font-weight-semibold
- --dls-font-weight-normal
- --dls-spacing-0-5
- --dls-spacing-1
- --dls-spacing-2
- --dls-spacing-3
- --dls-text-m-font-size
- --dls-text-m-line-height
- --dls-text-s-font-size
- --dls-text-s-line-height

## States

### Figma representation

- size: m / s
- intent: neutral / primary / info / success / warning / danger
- icon: true / false
- slot: true / false
- title: true / false
- description: true / false
- actions: true / false

### Code implementation

- `data-intent="neutral | primary | info | success | warning | danger"`
- `data-size="m | s"`
- `icon`, `title`, `description`, `children`, and the actions render only when
  provided.
- Alert root has no hover, pressed, disabled, selected, or focus state.
- Action focus and keyboard behavior are owned by the Buttons.

## Accessibility contract

- Root uses `role="alert"` for warning and danger, which interrupts
  screen readers, and `role="status"` for the other intents, which waits.
- Alert copy must communicate the status; do not rely on color alone.
- Leading icon is decorative and hidden with `aria-hidden="true"`.
- Action slot content must be keyboard accessible and directly related
  to the alert message.
- Alerts should remain visible until users have enough time to read and
  act.
- Consumers may pass `aria-live`, `aria-label`, or other root
  attributes when product context requires a different announcement
  pattern.

## Composition rules

- Keep title and description concise.
- Pair intent color with an icon and explicit text.
- Use one primary action and at most one secondary action.
- Action content should normally be a DLS Button in the size of the
  alert.
- Keep `children` to progress or a short list.
- Do not place forms, menus, or multiple competing actions inside
  Alert.
- Use AlertDialog or Dialog when the user must decide before
  continuing.
- Use Badge for compact status metadata.

## Known deviations

- Figma examples are fixed at 364px. Code is fluid width and relies on
  its parent container for sizing. Severity: low.

## Code example

```tsx
<Alert
  intent="success"
  size="m"
  icon={<CheckCircleIcon />}
  title="Saved"
  description="Your changes have been saved."
/>
```

```tsx
<Alert
  intent="danger"
  icon={<XCircleIcon />}
  title="Could not save"
  description="Check the highlighted fields and try again."
  primaryAction={<Button intent="danger">Review</Button>}
/>
```

## Cross-references

- AlertDialog (blocking confirmation)
- Dialog (modal surfaces)
- Button
- Actions (lays out the buttons)
- Badge (compact status metadata)
- ProgressBar (passive progress)
- specs/components/alert.md
- specs/foundations/accessibility.md
- specs/tokens/token-reference.md

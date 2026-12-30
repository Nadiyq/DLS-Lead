# RadiobuttonCard

Category: form control / card
React: <RadiobuttonCard>
Spec: specs/components/radiobutton-card.md
TSX: apps/storybook/src/stories/radiobutton/RadiobuttonCard.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/components-radiobuttoncard--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6602-8983

--------------------------------------------
## State implementation contract

Overlay tokens tint the whole card. A checked card keeps
its own color under the tint. The radio inside shows
the same hover and press state as the card.

- Unchecked: border → `--dls-color-border-base`
- Checked: bg → `--dls-color-intent-neutral-subtle`,
  border → `--dls-color-border-focus`
- Hover: `--dls-state-hover-overlay` on top of the bg
- Pressed: `--dls-state-pressed-overlay` on top of the bg
- Focus-visible: ring → `--dls-state-focus-ring-color`
  (0 0 0 3px box-shadow), on the card only
- Disabled: border → `--dls-color-border-disabled`,
  pointer-events none
- Disabled + checked: bg → `--dls-color-surface-disabled`
--------------------------------------------

## Purpose
Card-style radio selection — a bordered box wrapping a
Radiobutton with label and description. Used to make the
control more visually prominent or for better visual
consistency with surrounding elements like buttons and
filters. Same box pattern is used for all toggles —
checkboxes, radiobuttons, and switchers.

## Use when
- Visually prominent single-select options in card layouts.
- Plan or tier selection cards.
- Settings panels with exclusive toggle options.
- Consistent with CheckboxCard and SwitcherCard toggle
  patterns.

## Do NOT use for
- Simple inline radio — use Radiobutton.
- Multiple selections in card layout — use CheckboxCard.
- Toggle with immediate effect card — use SwitcherCard.
- Small inline toggles — use Radiobutton.

## Figma → Code mapping

### Figma component set: radiobutton-card (6602:8983)
| Figma property   | React prop       | Values / Notes |
|------------------|------------------|----------------|
| checked        | checked          | On or off. Off by default, as in code. |
| state            | —                | Figma-only (normal/hover/focus/pressed/disabled). CSS pseudo-classes + disabled prop in code. |
| text-position | textPosition  | Direct mapping: right, left. |
| label            | label            | Editable text in Figma. String prop in code. |
| description      | —                | Boolean toggle in Figma (show/hide). In code, presence of description string controls visibility. |
| description-text | description      | Editable text in Figma. description string prop in code. |

### Code-only props
| React prop       | Notes |
|------------------|-------|
| checked          | boolean, default false. |
| disabled         | boolean, default false. |
| label            | string, optional. |
| description      | string, optional. |
| textPosition  | "right" | "left", default "right". |
| onChange          | (checked: boolean) => void, optional. |
| name             | string, optional. |
| value            | string, optional. |
| className        | string, optional. |

Notes:
- Figma has separate description (boolean) and
  description-text (string) properties. In code, a single
  description string prop controls both visibility and
  content.
- The internal Radiobutton component handles the dot.

## Anatomy
1. Root — <div class="dls-radiobutton-card" role="radio">,
   interactive container with border and padding.
   data-selected, data-disabled, data-text-position
   attributes.
2. Radiobutton — embedded <Radiobutton> component.
   Handles the visual circle and inner dot.
3. Text block — <div class="dls-radiobutton-card__text">,
   contains label and description.
4. Label — <span class="dls-radiobutton-card__label">,
   medium text, primary color.
5. Description — <span class="dls-radiobutton-card__description">,
   small text, secondary color.

## Props / API
- checked          boolean, default false.
- disabled         boolean, default false.
- label            string, optional.
- description      string, optional.
- textPosition  "right" | "left", default "right".
- onChange          (checked: boolean) => void, optional.
- name             string, optional.
- value            string, optional.
- className        string, optional.
- Ref forwarded to root <div>.

## Tokens used
L4 component token (shared):
- --dls-radius-component-toggle-box

L2 semantic tokens:
- --dls-color-intent-neutral-subtle (checked bg)
- --dls-color-border-base (unchecked border)
- --dls-color-border-focus (checked border)
- --dls-color-border-disabled (disabled border)
- --dls-color-surface-disabled (disabled + checked bg)
- --dls-color-text-primary (label)
- --dls-color-text-secondary (description)
- --dls-color-text-disabled (disabled text)

L3 state tokens:
- --dls-state-hover-overlay (hover bg)
- --dls-state-pressed-overlay (pressed bg)
- --dls-state-focus-ring-color (focus ring)

Spacing/typography:
- --dls-spacing-1, --dls-spacing-2, --dls-spacing-2-5,
  --dls-spacing-3
- --dls-font-family
- --dls-text-m-font-size, --dls-text-m-line-height
- --dls-text-s-font-size, --dls-text-s-line-height
- --dls-font-weight-normal

## States

### Figma representation (radiobutton-card 6602:8983)
- checked: true / false
- state: normal / hover / focus / pressed / disabled
- text-position: right / left

### Code implementation
- :hover:not([data-disabled]) — hover overlay on the card.
- :active:not([data-disabled]) — pressed overlay on the card.
- :has(input:focus-visible) — box-shadow focus ring
  (0 0 0 3px) on the card.
- [data-selected] — neutral subtle bg + focus border.
- [data-disabled] — disabled border, no pointer events.
- [data-disabled][data-selected] — disabled surface bg.
- Transition: background 150ms ease, border-color 150ms
  ease. Guarded by @media (prefers-reduced-motion).

## Accessibility contract
- Root has role="group", and aria-disabled when disabled.
- The native input is the control and the only tab stop. It is
  labelled by the label and described by the description.
- Keyboard: Space selects the option. Arrow keys move the
  selection between radios that share a name.
- Contains an internal Radiobutton with hidden native input.
- Focus ring appears on the card for keyboard focus only.
- Disabled uses aria-disabled, pointer-events: none, and
  cursor: not-allowed.
- Respects prefers-reduced-motion.

## Composition rules
- RadiobuttonCard wraps an internal Radiobutton component.
  Do not nest additional components.
- Group RadiobuttonCard items in a container with
  role="radiogroup".
- All items in a group must share the same name prop.
- Use the same toggle-box pattern (CheckboxCard,
  RadiobuttonCard, SwitcherCard) within a single group.
- Do not mix with inline Radiobutton in the same group.

## Known deviations
- No L4 color tokens in tokens.json. Uses L2 semantic
  tokens directly. --dls-radius-component-toggle-box is
  shared across all toggle box variants. Severity: low.

## Code example
<div role="radiogroup">
  <RadiobuttonCard
    name="plan"
    value="standard"
    label="Standard plan"
    description="Best for individuals"
    checked={plan === 'standard'}
    onChange={() => setPlan('standard')}
  />
  <RadiobuttonCard
    name="plan"
    value="pro"
    label="Pro plan"
    description="Best for teams"
    checked={plan === 'pro'}
    onChange={() => setPlan('pro')}
  />
</div>

<!-- Left-oriented text -->
<RadiobuttonCard
  label="Option"
  description="Description"
  textPosition="left"
  checked
/>

## Cross-references
- Radiobutton (inline radio without box)
- CheckboxCard (multi-select card)
- SwitcherCard (toggle with immediate effect card)
- FormField (label/hint wrapper)
- specs/components/radiobutton-card.md

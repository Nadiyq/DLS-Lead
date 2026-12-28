# InputGroup

Category: input / compound
React: <InputGroup>
Spec: specs/components/input-group.md
TSX: apps/storybook/src/stories/input-group/InputGroup.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/components-inputgroup--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6595-15608

## State implementation contract

- Input focus: border → `--dls-color-component-input-border-focus`,
  3px ring around the group → `--dls-state-focus-ring-color`
- Error: border and dividers → `--dls-color-intent-danger-border`,
  field → `--dls-color-intent-danger-subtle`
- Disabled: box → `--dls-color-component-input-bg-disabled`,
  border → `--dls-color-component-input-border-disabled`
- Button hover / pressed: overlay tokens, inset ring on focus-visible

## Purpose
Combined input field with attached action buttons on one
or both sides. Used for increment/decrement, apply, copy,
or other input-adjacent actions.

## Use when
- Input with attached action button (apply, copy, go).
- Increment/decrement stepper control.
- Input with action on one or both sides.
- Compact input + button combination in tight layouts.

## Do NOT use for
- Search with icon — use SearchField.
- Input with slot content (badges, labels) — use SlotField.
- Multiple grouped buttons without input — use ButtonGroup.

## Figma → Code mapping

### Figma component set: input-group (6595:15608)
| Figma property   | React prop       | Values / Notes |
|------------------|------------------|----------------|
| state            | (none)           | normal, filled, focus, error, disabled. Filled comes from value, focus from CSS, error and disabled from props. |
| location         | location         | Direct mapping: start, end, both. |
| size             | size             | Direct mapping: m, s. |

### Code-only props
| React prop       | Notes |
|------------------|-------|
| label, hint, error | Same as every other field. |
| buttonLabel      | string or [start, end] tuple. |
| buttonIcon, buttonIconEnd | Icon before or after the label, one or [start, end]. |
| buttonIconOnly   | Icons alone, buttonLabel stays as the accessible name. In Figma, swap button for icon-button. |
| iconStart, iconEnd | Icon or short sign in the field. In Figma, swap text-field for slot-field. |
| clearable, onClear | Clear button in the field. |
| onStartClick     | Start button click handler. |
| onEndClick       | End button click handler. |
| startDisabled    | Disable start button independently. |
| endDisabled      | Disable end button independently. |
| disabled         | Disables entire component. |
| className        | Layout composition only. |

Notes:
- Choose state first, then swap the button or the field. Changing
  state brings the original parts back.
- Standard input HTML attributes go to the inner <input>.

## Anatomy
1. Root — <div class="dls-input-group">, column with label, box, message.
2. Box — "__box", the shared border and radius, 32px (m) or 24px (s).
3. Start and end button — "__button", with optional "__button-icon".
4. Divider — "__divider", 1px, follows the border color of the state.
5. Field — "__field" with "__icon", "__input" and "__clear".

## Props / API
See specs/components/input-group.md. Ref goes to the <input>.

## Tokens used
L4 component tokens (shared with TextField):
- --dls-color-component-input-bg-base
- --dls-color-component-input-bg-disabled
- --dls-color-component-input-fg-base
- --dls-color-component-input-fg-placeholder
- --dls-color-component-input-fg-disabled
- --dls-color-component-input-border-base
- --dls-color-component-input-border-disabled
- --dls-radius-component-input

L2/L3 semantic tokens:
- --dls-color-intent-neutral-text (button text)
- --dls-color-intent-danger-border, --dls-color-intent-danger-subtle (error)
- --dls-color-text-secondary (icons in the field)
- --dls-color-text-disabled (disabled button text and icons)
- --dls-state-hover-overlay, --dls-state-pressed-overlay (button)
- --dls-state-focus-ring-color

## States
state on the group: normal, filled, focus, error, disabled
(size × location × state = 30 variants). Set it on the group, not on the
nested field.

## Accessibility contract
- Buttons are native <button type="button">, named by buttonLabel, also
  when only the icon shows.
- label is linked to the <input>, hint and error describe it, and error
  sets aria-invalid. Without label, pass aria-label.
- Tab moves between buttons and input. Enter/Space presses a button.
- Respects prefers-reduced-motion.

## Composition rules
- One button per side at most.
- The group fills its container. Set the width on the container.

## Known deviations
- "Set a size with its unit" in the Figma playground is a button-group
  with two steps at the end. The story puts one step on each side.

## Code example
<InputGroup
  buttonLabel="Apply"
  location="end"
  size="m"
  placeholder="Enter code"
  onEndClick={handleApply}
/>

<InputGroup
  buttonLabel={['Remove one', 'Add one']}
  buttonIcon={[<MinusIcon />, <PlusIcon />]}
  buttonIconOnly
  location="both"
  value={count}
  onStartClick={() => setCount(c => c - 1)}
  onEndClick={() => setCount(c => c + 1)}
/>

## Cross-references
- Button (standalone action)
- ButtonGroup (grouped buttons without input)
- TextField (standalone input)
- SlotField (input with icon/content slots)
- FormField (label/hint wrapper)
- specs/components/input-group.md

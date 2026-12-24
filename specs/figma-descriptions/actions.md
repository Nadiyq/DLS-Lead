# Actions

Category: action
React: <Actions>
Spec: specs/components/actions.md
TSX: apps/storybook/src/stories/actions/Actions.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/components-actions--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=7736-37074

--------------------------------------------
## State implementation contract

Actions is a layout wrapper with no states of its own.
Each Button handles its own states.
--------------------------------------------

## Purpose
One or two separate buttons that finish a task: a primary
action and an optional secondary one.

## Use when
- Saving or cancelling a form.
- Confirming or dismissing a dialog.
- Answering an alert or an empty state.

## Do NOT use for
- Joined buttons that work as one control: use ButtonGroup.
- Three or more actions: use standalone Buttons or a menu.

## Figma → Code mapping

### Figma component set: actions (7736:37074)
| Figma property   | React prop       | Values / Notes |
|------------------|------------------|----------------|
| secondary-action | secondaryAction  | Figma boolean. In code, leave the prop out to hide it. |
| orientation      | orientation      | horizontal, vertical. Direct mapping. |
| size             | size             | m, s. Direct mapping. |
| align            | align            | left, center, right, stretch. Direct mapping. |

Both nested buttons are exposed, so their text, icons and
intent can be set from the right panel of actions. In code,
set them on the Button in each slot.

### Code-only props
| React prop       | Notes |
|------------------|-------|
| primaryAction    | The main Button. Always visible in Figma. |
| className        | Layout composition only. |

## Anatomy
1. Root wrapper: <div class="dls-actions">, flex, as wide
   as its parent.
2. secondary-action: Button, outline by default.
3. primary-action: Button, filled by default.

## Tokens used
- --dls-spacing-3 (gap, m)
- --dls-spacing-2 (gap, s)

## Accessibility contract
- The DOM order is the visual order: secondary, then
  primary, in both orientations.
- Each button is a native <button> with its own focus ring.
- Labels name the action: "Save changes", not "OK".

## Composition rules
- Each slot takes one Button.
- Do not set variant or size on the buttons. They follow
  Actions through ButtonGroupContext.

## Code example
<Actions
  primaryAction={<Button>Save changes</Button>}
  secondaryAction={<Button>Cancel</Button>}
/>

## Cross-references
- Button (child component)
- ButtonGroup (joined buttons)
- specs/components/actions.md

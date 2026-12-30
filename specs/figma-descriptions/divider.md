# Divider

Category: layout / visual divider
React: <Divider>
Spec: specs/components/divider.md
TSX: apps/storybook/src/stories/divider/Divider.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/components-divider--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6597-19415

--------------------------------------------
## State implementation contract

No interactive states. Divider is a static visual
divider line. No hover, pressed, focus, disabled,
transitions, or animations.
--------------------------------------------

## Purpose
Visual divider line between content sections, list items,
or toolbar groups. Renders as a 1px line using the base
border color. Supports horizontal and vertical orientations.

## Use when
- Dividing content sections vertically.
- Separating list items.
- Grouping toolbar actions.
- Creating visual breaks between card sections.

## Do NOT use for
- Decorative borders on containers → use border tokens.
- Spacing between elements → use spacing tokens.
- Content grouping with headings → use section headings.

## Figma → Code mapping

### Figma component set: divider (6597:19415)
| Figma property | React prop       | Values / Notes |
|----------------|------------------|----------------|
| vertical       | orientation      | Toggle. false → "horizontal" (default), true → "vertical". |
| variant        | variant          | default, light. Direct mapping. |

### Code-only props
| React prop       | Notes |
|------------------|-------|
| className        | string, optional. |

Notes:
- Figma wraps the 1px line in a frame, so it can stretch.
  Code renders the line directly as the root element.

## Anatomy
1. Root — <div class="dls-divider" role="separator"
   aria-orientation="...">, the 1px line itself.
   data-orientation controls direction.

## Props / API
- orientation      DividerOrientation, default "horizontal".
                   "horizontal" | "vertical".
- variant          DividerVariant, default "default".
                   "default" | "light" (on filled surfaces).
- className        string, optional.
- Ref forwarded to root <div>.

## Tokens used
L2 semantic tokens:
- --dls-color-border-base (line color, default)
- --dls-color-border-on-filled (line color, light)

No L4 component tokens exist for divider in tokens.json.

## States

### Figma representation (divider 6597:19415)
- vertical: false / true
- variant: default / light
- No state variations.

### Code implementation
- Static display only. No transitions or animations.
- No hover, focus, pressed, or disabled states.

## Accessibility contract
- Root has role="separator" with aria-orientation.
- Not keyboard focusable.
- Decorative visual — assistive technology recognizes
  the separator role for structural context.
- No motion to guard.

## Composition rules
- Divider is self-contained. No children.
- Horizontal: place between vertical content sections.
  Width stretches to 100% of parent.
- Vertical: place between horizontal items (toolbars,
  inline groups). Height stretches via align-self: stretch.
- Do not use for spacing — use spacing tokens instead.

## Known deviations
- No L4 component tokens in tokens.json. Uses
  --dls-color-border-base directly.
  Severity: low.

## Code example
<!-- Horizontal (default) -->
<Divider />

<!-- Vertical in toolbar -->
<Toolbar>
  <Button variant="ghost" iconOnly icon={<BoldIcon />} aria-label="Bold" />
  <Divider orientation="vertical" />
  <Button variant="ghost" iconOnly icon={<LinkIcon />} aria-label="Link" />
</Toolbar>

<!-- Between rows: none above the first or below the last -->
<Text title="Northwind Traders" description="INV-2096" />
<Divider />
<Text title="Blue Harbor Studio" description="INV-2095" />

<!-- On a filled surface -->
<Divider variant="light" />

## Cross-references
- Resizable (drag-handle divider)
- List / ListItem (list context)
- Toolbar (toolbar context)
- specs/components/divider.md

---
name: Accordion
category: component
status: active
source_of_truth:
  - apps/storybook/src/stories/Accordion.tsx
  - apps/storybook/src/stories/accordion.css
  - tokens/tokens.json
---

# Accordion

## Metadata

- Category: layout / disclosure
- Variants: none
- Intents: none
- Sizes: none

## Overview

Use `AccordionItem` for collapsible content sections. Wrap multiple items in `Accordion` for a grouped layout.

`Accordion` fills the width of the space it is in.

There is no disabled state. If a section does not apply, leave it out.

Do not use it for navigation or tabbed interfaces.

## Anatomy

- Root (`Accordion`): groups items
- `AccordionItem` root
- Trigger button with title and chevron
- Collapsible content area

## Tokens Used

- `--dls-color-component-accordion-*`
- `--dls-radius-component-accordion`
- `--dls-spacing-*`

## Props / API

- `title` — header text
- `children` — collapsible content
- `defaultOpen` — start expanded

## States

- closed (default)
- open
- hover
- focus-visible: ring with rounded corners, no divider under it

## Code Example

```tsx
<Accordion>
  <AccordionItem title="Section one" defaultOpen>
    Content here.
  </AccordionItem>
  <AccordionItem title="Section two">
    More content.
  </AccordionItem>
</Accordion>
```

## Cross-References

- [../patterns/composition.md](../patterns/composition.md)

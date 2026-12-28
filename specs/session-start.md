---
name: Session Start
category: system
status: active
read_when: every_ui_task
related:
  - README.md
  - tokens/README.md
  - tokens/token-reference.md
  - patterns/composition.md
  - patterns/accessibility-generation.md
---

# DLS-Lead Session Start

Use this checklist at the start of every UI task.

## Workflow

1. Identify whether the task is foundations, composition, or a specific component.
2. Read [tokens/README.md](tokens/README.md) and [tokens/token-reference.md](tokens/token-reference.md).
3. Read the relevant foundation specs before making visual decisions.
4. Read the relevant component spec before using or editing a component.
5. Check Storybook or the Storybook MCP server for exact props, examples, and states.
6. Use an existing DLS component if it exists. If not, stop and ask.

## What To Read For Common Tasks

- New screen or flow: [patterns/component-selection.md](patterns/component-selection.md) and [patterns/composition.md](patterns/composition.md)
- Color or theming change: [foundations/color.md](foundations/color.md)
- Layout or spacing change: [foundations/spacing.md](foundations/spacing.md)
- Typography choice: [foundations/typography.md](foundations/typography.md)
- Interactive states: [foundations/motion.md](foundations/motion.md)
- Accessibility, keyboard, or ARIA: [foundations/accessibility.md](foundations/accessibility.md)
- Tables, or rows with badges or numbers: [patterns/data-table.md](patterns/data-table.md)
- Generating or editing React components: [patterns/accessibility-generation.md](patterns/accessibility-generation.md)
- Icons: [foundations/iconography.md](foundations/iconography.md)
- Responsive layout: [foundations/breakpoints.md](foundations/breakpoints.md) and [foundations/grid.md](foundations/grid.md)
- Component styling: relevant file in [`components/`](components/)

## Hard Rules

- Use only named DLS tokens. No raw hex, rgba, px, or ad hoc radii in component styles.
- Look up focused token files before choosing color, spacing, type, elevation, or motion values.
- Use `data-*` attributes and native states, not class-based variants.
- Dropdowns, menus, and popovers are composed with `List` and `ListItem`.
- Icons come from `lucide-react` only.
- A field is as wide as the content it is expected to hold: [patterns/composition.md](patterns/composition.md), Field Width.
- Focus uses `:focus-visible` and a ring, never `outline` styling as the visual treatment.
- Use semantic HTML and accessible names for every interactive element.
- Test UI by role and accessible name instead of `getByTestId`.

## Decision Order

1. Existing component
2. Existing component variant
3. Existing token family
4. New token or new component only if the system truly lacks it

If you are between two plausible visual choices, choose the one already represented in specs, tokens, or Storybook.

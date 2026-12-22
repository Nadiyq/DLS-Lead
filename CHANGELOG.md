# Changelog

All notable changes to DLS-Lead are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

Breaking changes to component props, `data-*` attributes, or token names are
listed under **Breaking** with the old and new name, so agents and codemods can
migrate consuming code.

## [Unreleased]

### Added

- Public API barrel `apps/storybook/src/stories/index.ts` that re-exports every
  component module.
- Component index in `llms.txt` and `specs/components/README.md` listing every
  public export with its source file and spec.
- Manifest for `Table`, and `tokens.json` entries for the seven Accordion Item
  tokens that existed only in the generated outputs.
- `build-manifest.mjs --stamp` records a manifest's source hash after review.

### Changed

- `build-manifest.mjs` validates sub-components and the full manifest schema, and
  no longer warns about inherited props, `type`-based variants, or composite
  typography tokens.
- Manifests now list every token their component uses. The chart manifests
  describe their keyboard and focus behavior.
- The barrel resolves duplicate type names: `DotIntent` comes from `Dot`,
  `SortDirection` comes from `TableHeaderCell`, and the `DropdownSorting`
  version is exported as `DropdownSortDirection`.

### Fixed

- `Table`, `TableHeaderCell`, `TopBar`, `Filters`, and `AvatarStack` turn off
  transitions when the user prefers reduced motion.

## [0.1.0] - 2026-06-11

First baseline release: all components built from Figma and rolled out.

### Added

- 4-layer DTCG token model in `tokens/tokens.json` (Primitives, Semantics,
  State, Component) with generated CSS, SCSS, and TypeScript outputs.
- React components with Storybook stories, covering actions, inputs, forms,
  navigation, overlays, dropdowns, tables, charts, and feedback.
- Component specs, manifests, and Figma links in `specs/components/`.
- Foundations, patterns, and token specs in `specs/`, plus the prompt library
  in `prompts/`.
- Storybook MCP server, `AGENTS.md`, `CLAUDE.md`, `llms.txt`, Claude skills,
  and the `lint-tokens` PostToolUse hook.

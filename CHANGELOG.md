# Changelog

All notable changes to DLS-Lead are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

Breaking changes to component props, `data-*` attributes, or token names are
listed under **Breaking** with the old and new name, so agents and codemods can
migrate consuming code.

## [Unreleased]

### Breaking

- `Breadcrumbs` no longer exports `Slash`. Import the icon from `lucide-react`.
- `CheckboxBox` is now `CheckboxCard`, and `CheckboxBoxProps` is
  `CheckboxCardProps`. The class is `dls-checkbox-card`.
- `Checkbox` and `CheckboxCard`: `textOrientation` is now `textPosition`.
- `RadiobuttonBox` is now `RadiobuttonCard`, and `RadiobuttonBoxProps` is
  `RadiobuttonCardProps`. The class is `dls-radiobutton-card`.
- `Radiobutton` and `RadiobuttonCard`: `textOrientation` is now `textPosition`.
- `SwitcherBox` is now `SwitcherCard`, and `SwitcherBoxProps` is
  `SwitcherCardProps`. The class is `dls-switcher-card`.
- `Switcher` and `SwitcherCard`: `textOrientation` is now `textPosition`.
- `PageButton` is now `PaginationPage` for page numbers and `PaginationArrow` for
  `type="previous"` and `type="next"`. `type="more"` is gone. The classes are
  `dls-pagination-page` and `dls-pagination-arrow`.
- `ItemsPerPage` is now `PaginationItemsPerPage`, with the class
  `dls-pagination-items-per-page`.
- `Pagination`: `variant="bordered"` and `variant="borderless"` are now `bordered`
  and `bordered={false}`. The attribute is `data-bordered`.
- `CarouselDots` is now `PaginationDots`, with the class `dls-pagination-dots`.
  The token `--dls-radius-component-carousel-dot` is now
  `--dls-radius-component-pagination-dot`.

### Added

- Public API barrel `apps/storybook/src/stories/index.ts` that re-exports every
  component module.
- `Carousel`: `aria-label` names the carousel for screen readers, and a swipe
  changes the slide on touch screens.
- `Pagination`: `padding={false}` lines the bar up with the content around it, and
  `showPages={false}` leaves only Previous and Next.
- Component index in `llms.txt` and `specs/components/README.md` listing every
  public export with its source file and spec.
- Manifest for `Table`, and `tokens.json` entries for the seven Accordion Item
  tokens that existed only in the generated outputs.
- `build-manifest.mjs --stamp` records a manifest's source hash after review.
- Specs, manifests, and Figma description files for the six form templates:
  `LoginForm`, `SignupForm`, `OtpForm`, `ContactForm`, `BookServiceForm`, and
  `UploadFileForm`.
- Exported types `SignupFormData`, `ContactFormData`, and `BookServiceFormData`
  for the `onSubmit` payloads.

### Changed

- `Carousel` shows one dot per position. With several slides visible, the last
  dots used to do nothing.
- `Carousel` is as wide as its visible slides and sits in the middle, so the next
  slide no longer peeks in. Slides out of view are skipped by Tab and screen
  readers, and the arrows are named "Previous slide" and "Next slide".
- `CarouselArrow` has the shadow, also when disabled, and the focus background
  from Figma.
- `Pagination`: skipped pages are plain text instead of a disabled button, as in
  Figma. The page size button is now announced as "Items per page: 10".
- `Pagination` shows only Previous and Next when it is too narrow for the page
  numbers, for example on a phone.
- `Pagination` `bordered` has a line on top instead of a box, as in Figma. `Table`
  uses it. The page size hides below 760px, because the longest row of pages did
  not fit next to it.
- `Checkbox` draws its check at 16px, as in Figma, and has no border when it is
  checked and disabled.
- `CheckboxCard`, `RadiobuttonCard` and `SwitcherCard` show hover, press and
  keyboard focus on the whole card.
- `Switcher` keeps the same space around its knob on both sides, and an
  unchecked track keeps its background under the hover and press tint.
- `Breadcrumbs` items of type `dropdown` and `more` announce a menu and accept
  `open`. A path that does not fit wraps between items.
- `build-manifest.mjs` validates sub-components and the full manifest schema, and
  no longer warns about inherited props, `type`-based variants, or composite
  typography tokens.
- Manifests now list every token their component uses. The chart manifests
  describe their keyboard and focus behavior.
- Storybook upgraded from 10.2 to 11.1. It needs Node.js 22.12 or higher.
- Agent docs and prompts use the Storybook 11 MCP tool names: `docs-list`,
  `docs-show`, `docs-show-story` and `test-run`. The story-writing guidance is
  now `npx storybook skills write-stories --mcp`.
- The barrel resolves duplicate type names: `DotIntent` comes from `Dot`,
  `SortDirection` comes from `TableHeaderCell`, and the `DropdownSorting`
  version is exported as `DropdownSortDirection`.
- CI runs the Storybook interaction and accessibility tests on every pull request.
- `List`, `DropdownAccount`, `DropdownColumns`, and `DropdownColumnActions` use
  `role="group"` instead of `role="listbox"`. Selected `ListItem` buttons expose
  `aria-current`; `aria-selected` is kept for `role="option"` rows.
- `CheckboxBox`, `RadiobuttonBox`, and `SwitcherBox` expose their native input as
  the only control. Enter no longer toggles them; Space does.
- `SidebarItem` renders native buttons instead of `role="menuitem"`. Its toggle
  and action buttons are reachable by keyboard.
- `TableColumn` exposes itself as a one-column table.

### Fixed

- `Table`, `TableHeaderCell`, `TopBar`, `Filters`, and `AvatarStack` turn off
  transitions when the user prefers reduced motion.
- `BookServiceForm` submits the day the user picked. In time zones ahead of UTC
  it submitted the day before.
- Form template cards use `--dls-shadow-surface-md`. They referenced
  `--dls-shadow-dropdown`, which does not exist, so no shadow rendered.
- `SignupForm`, `BookServiceForm`, and `UploadFileForm` honor
  `prefers-reduced-motion`.
- The `ContactForm` topic select and `BookServiceForm` service select have
  accessible names, and the image placeholder text meets contrast.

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

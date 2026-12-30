# Component Refinement Standard

What a refined component looks like in Figma and in code. Used by `/refine-component`.

Rules marked **(proposed)** are not settled yet. Raise them with the first component they affect. Once approved, remove the mark. If declined, rewrite the rule.

Two rules win over everything below:

- **The matrix is always full.** Every combination of variant options exists as a variant.
- **One answer for the whole system.** The same concept has the same name, position and default in every component. Before proposing a name, check how other components do it. If the better name differs from theirs, propose the change for all of them.

## 1. Layers, properties, slots

- Layers are named after their role in kebab-case: `icon-left`, `title`, `actions`. No `Frame 12`, `Group`, `Rectangle`.
- A layer has the same name in every variant. Figma uses names to carry overrides over when a variant is switched.
- Where the code has a class for the part, use the same word: `.dls-dialog__actions` and `actions`.
- Colors, radii, padding and gaps are bound to variables, and text uses a text style. Bind to L4 or L2, never to an L1 primitive.
- Spacing is always a token, never a raw value, also outside the component: playground examples, page frames and stories. In Figma bind gaps and paddings to the `spacing` variables, in stories use `var(--dls-spacing-*)`. The inspector lists what is left under `rawSpacing`. The one exception is the negative gap that makes avatars overlap in `avatar-stack`.
- Every property controls something. Visible copy that a designer would change has a TEXT property.
- No layer is hidden without a BOOLEAN property that can show it.
- Slots have a description (use for, examples, guidelines) and preferred instances. Set a minimum or maximum only where the design breaks without it. Figma shows it as a warning and does not block.
- Do not put layers that carry component properties inside a slot, because Figma removes the property.
- Every component set has a description and a Storybook link.

## 2. Component names

- A name says what the component is to someone who has never opened the file: `accordion`, not `collapsible-wrapper`.
- Prefer the word that people search for, and check it against what other well-known design systems use.
- The Figma name is the React name in kebab-case: `AlertDialog` is `alert-dialog`. Only the leading dot may differ.
- Subcomponents start with the parent's name, so they sort together: `accordion`, `accordion-item`.
- Page names are spelled correctly and match the component.
- Names say role, not looks or position, unless that is the only difference.
- Put synonyms in the description, so the Assets search finds them: "Also known as: modal, popup".

## 3. Nested components: show or hide

Ask of every nested property: does a designer change this on a normal screen?

| Answer | What to do |
|---|---|
| Often | Show it on the parent |
| Sometimes, and free-form | Use a slot with preferred instances |
| Sometimes, and one of a few | Use an instance swap with preferred instances |
| Rarely, or it would break the design | Do not expose it. It is still reachable by selecting the layer |

- Exposing a nested instance shows all of its properties. If only one is useful, do not expose the instance. Give the parent its own property for that part.
- Never expose the `state` of a nested part, for example the hover state of a dialog's close button.
- Fixed parts such as a close button, a chevron or a divider are not exposed.
- Aim for no more than about eight properties in the parent's panel **(proposed)**. Above that, look for parts that belong in a slot.
- A part that nearly every design uses and changes, such as the badge and the button in `card`, stays a fixed, exposed part with its own toggle. Do not turn it into slot content: a slot can't show the settings of what is inside, and too much freedom makes the component harder to use. The slot next to it is for extra cases.
- Hiding something must not remove an ability that the React component offers.

## 4. Properties in the right panel

Figma always lists variant properties above the others, so the order is:

1. `variant`, `size`, `intent`
2. Layout: `vertical`, `breakpoint`, `align`
3. Value: `open`, `active`, `checked`, `selected`
4. `state`, always the last variant property
5. Text, in reading order: `label` or `title`, then `description`, `hint`
6. Optional parts, left to right and top to bottom, each toggle directly followed by its content
7. Slots
8. Exposed nested instances

Names:

- kebab-case, with no `?`, capitals or spaces: `padding`, not `padding?` or `paddings`.
- Something that is there or not is an on/off toggle named after it, with the options `true` and `false`: `bordered`, not `variant` with `bordered` and `borderless`. A dropdown with two options is only for two things that each need a name, such as `right` and `left` in `text-position`.
- Same word as the React prop where there is one: `variant`, not `type`, when the prop is `variant`.
- The look of a surface is `variant`, with the words that `button` and `badge` use: `filled`, `outline`, `soft`, `ghost`. Not `regular`, `muted` or `default`.
- A toggle is named after the part: `icon-left`. The property that swaps an icon is `change-icon-left`, or `change-icon` when there is only one. No `-content` for icons, because nothing but an icon goes there.
- An icon swap points straight at the icons, not at a nested component such as `icon-slot`. A nested component makes designers click two levels deep to change an icon.
- Slots add `-content` to the name of their toggle: `slot` and `slot-content`, `slot-left` and `slot-left-content`.
- Text that can be hidden adds `-text` to the name of its toggle: `description` and `description-text`.
- A slot is off by default, because an empty slot leaves blank space.
- Something that opens and closes has `open` with `off` and `on`, not `active`.
- Options are lowercase: `m`, `s`, `on`, `off`.
- Direction is the toggle `vertical` with `true` and `false` in every component, never a dropdown with `horizontal` and `vertical`. In React the prop stays `orientation`, and the manifest maps `false` to `horizontal` and `true` to `vertical`. The default follows the component: `form-field` starts on `true`. A property with more directions, such as `orientation` in `tooltip`, stays a dropdown.
- The side the text is on is `text-position` with `right` and `left`, not `text-orientation`.
- A control that is on or off has `checked`, off by default, not `selected`. The same control in a bordered box ends in `-card`: `checkbox-card`, `radiobutton-card`, `switcher-card`. The whole card shows hover, press and focus, with one focus ring, and the control inside is not exposed.
- The button family (`button`, `icon-button`, `button-group`) starts on `filled`.
- The default option is the same as the default in code.

Matrix:

- `state` holds `normal`, `hover`, `focus`, `pressed`, `disabled`. A separate `disabled` property next to `state` leaves gaps such as disabled plus hover, so `disabled` is a value of `state`.
- If a combination makes no sense, the axes are wrong. Merge two axes, turn one into a BOOLEAN, or split the component. Do not leave the gap and do not draw a meaningless variant.
- Add a variant axis only for a change in structure or style. Use a BOOLEAN for showing a part and a swap or slot for changing it.

## 5. Dot in front of subcomponents

A leading dot (`.calendar-day`) keeps a component out of the published library. Designers who use the library in another file cannot insert it, and it does not appear there among a slot's or swap's preferred instances.

| Subcomponent | Dot |
|---|---|
| Used only inside its parent, never placed or swapped by a designer: `calendar-day`, `carousel-arrow` | Yes |
| Goes into a slot, or is a preferred instance anywhere: `accordion-item`, `cell-item-text` | No |
| Useful alone on a screen | No |
| Exists in code as an exported component that products use directly | No |

Before adding a dot, check every slot and swap in the file that lists the component. Say how many uses it has. Adding a dot to a published component removes it from the library at the next publish.

## 6. Component page

Top-level frames sit in one row with aligned tops and a 72 px gap, left to right:

1. **Component**: title, one-line description, then the main component set with its labelled matrix
2. **Subcomponents**: public ones first, then dotted ones
3. **Docs**: when to use, when not to, property table, keyboard and accessibility notes **(proposed, new frame)**
4. **Playground**

- A main component and its subcomponents live on the same page. Parts used by several components live on `Parts`.
- Frames are named `<component>`, `subcomponents`, `docs`, `playground`.
- Reuse the existing frame style: header, content, footer and the matrix labels.
- Nothing else is on the page: no stray text, tests or old copies.

## 7. Playground

Shows the component as it looks in a real product.

- Real content from one believable SaaS product: real names, amounts, dates, statuses. No lorem ipsum, no `Dialog Title`, no `Button`. No real people's data.
- Keep the examples that are already there, and add to them.
- Cover the common use cases, at least: the most common use, one with optional parts on, one with long or awkward content, and one inside its usual surroundings, for example a dialog over a page.
- Built only from instances with their properties and slots, never detached. If an example cannot be built that way, the component is missing something. Add that to the proposals.
- Where a group component exists, use it, never loose items side by side: `tab-group` instead of `tab-item`s, `button-group` instead of a row of `icon-button`s. The same in Storybook. Two separate buttons that finish a task, such as Cancel and Save, are `actions`.
- In rows, everything aligns left except numbers, which align right. Badges start on one shared left edge: put each one in a `cell` frame, 80px wide (spacing `20`) or wider in every row when a badge needs it. This includes counters: a number inside a badge is a badge. Recipe: `specs/patterns/data-table.md`, Alignment.
- A title with a description under it has a gap of at least 2px (spacing `0,5`), never 0, in rows, next to an avatar and in captions. Recipe: `specs/patterns/composition.md`, Avatar With Title And Description.
- Fields are as wide as the content they are expected to hold, in steps of 40px, never a long field for a short value. The same kind of field has one width inside a card. Recipe: `specs/patterns/composition.md`, Field Width.
- No icon without a meaning. Optional icons are off by default in a component, and a check in a field means only that the value was just saved or verified.
- Each example has a short caption that says when to use it.
- The same examples in light and dark.
- The same content exists in Storybook as a story.

## 8. Sync

`npm run figma:sync-status -- <kebab>` compares the saved Figma snapshot with the manifest:

| Check | Passes when |
|---|---|
| name | Every Figma set is in the manifest under the same name |
| properties | Every Figma property is mapped, and every mapped property exists in Figma |
| options | Every variant option is accepted by the React prop, and the other way round |
| defaults | Figma and code start on the same option |
| matrix | No variant combination is missing or duplicated |

A component is refined when all five pass, or when each remaining difference is one the user decided on and is listed under `knownDeviations` in the manifest.

After a sync, `npm run figma:accept -- <kebab>` records both sides as the last agreed version. From then on, `Changed since sync` shows whether Figma, code or both moved:

- Figma: name, properties, matrix and look (colors, sizes, layout, text styles). Changes inside a nested component show up on that component, not on its parent. A new value for a variable that a component uses counts as a change of its look.
- Code: props, the component file and its CSS file. Token values and stories are not compared.

A change here is not an error. It says which side to bring over to the other. The check reads the last snapshot, not the live file, so a later edit in Figma shows up only after a new snapshot.

# Refine Component

Arguments: `$ARGUMENTS`, a Figma link to a component, a component set or its page. Several links are refined one at a time.

Takes one existing component through cleanup, proposals, playground and Figma-to-code sync, so that Figma, code, manifest and docs say the same thing. Then moves to the next link.

Use the other commands for other jobs: `/build-component` for a component that does not exist in code, `/audit-component` for a code-only report.

## Read first

1. `.claude/skills/component-refinement.md`: the standard every component is checked against
2. `.claude/skills/dls-enforcement.md`, before any CSS or TSX
3. `specs/components/<kebab>.md`, its manifest, `specs/figma-descriptions/<kebab>.md`, and the TSX, CSS and stories
4. The Figma `figma-use` skill, before any `use_figma` call, and `figma-generate-library`, before the first call that edits

Use the official Figma MCP only.

## What needs approval

| Step | Approval |
|---|---|
| Cleanup that follows the standard and that users do not see: layer names, bindings, descriptions, preferred instances, stray objects | None. Fix it and list it. |
| Playground content | None. Build it and show it. |
| Anything a user of the library sees or may have used: component, property or option names, defaults, added or removed properties and variants, exposed instances, dots, page layout | Propose it. Apply only what was approved. |
| Deleting a variant, property, slot or component | Propose it on its own line and say what existing instances lose. |

An approved proposal that applies to every component becomes a house rule. Record it in `component-refinement.md`, in the same commit, so it is not asked again.

## 1. Inspect, without editing

1. Run `scripts/figma/inspect-component.js` through `use_figma`, with `TARGET_ID` set from the link. It returns a snapshot, cleanup findings and the page layout.
2. Take a screenshot of each top-level frame on the page.
3. Match every component set to its React component through the `figma` block of the manifests. If a set has no manifest, say so. Do not guess.
4. Run `/audit-component <Name>` for the code side.
5. Save the snapshot to `specs/figma-snapshots/<kebab>.json` and run `npm run figma:sync-status -- <kebab>` to list where Figma and code already disagree. If the component was synced before, `Changed since sync` says which side moved. Bring that change to the other side instead of undoing it. If both moved on the same thing, ask.

The inspector reports candidates, not verdicts. Look at each one before changing it: a hidden layer or an unbound value can be deliberate.

## 2. Clean up Figma

1. Save a restore point with `save_file_version`, titled `Before refining <name>`.
2. Someone may be editing the file at the same time. Re-read each node immediately before writing to it. If it changed since step 1, keep their version and report it.
3. Fix the no-approval items from the table, across all variants in one pass, so a layer has the same name in every variant.
4. Run the inspector again. Confirm that the matrix, the property list and the defaults are the same as before the cleanup.

## 3. Propose

Send one message with a table per topic, and leave out topics that have nothing to change:

1. **Names** of the component and its subcomponents
2. **Nested components**: what to show, what to hide
3. **Properties**: names, order, defaults
4. **Dots**: which subcomponents get one, which lose one
5. **Page layout**
6. **Matrix**: gaps and how to close them

Each row has: now, proposed, why, and what it changes in code. Number the rows so they can be approved by number. Mark the ones that would apply to every component. Then wait for the answer.

## 4. Apply what was approved

1. Figma first, then code, so the snapshot is the reference.
2. Rename properties with `editComponentProperty`. Do not delete and re-create them, because that drops the values set on existing instances.
3. When a variant axis changes, build the new variants before removing the old ones, and leave the matrix full.
4. The Plugin API has no documented way to reorder properties. Check the resulting order. If it is not the approved one, give the exact order to drag in the right panel.

## 5. Build the playground

Follow "Playground" in the standard. Use the same content in the Figma playground and in a story, so both can be compared side by side.

## 6. Sync code

1. Update the TSX, CSS, stories and exports for the approved changes. A renamed prop or component breaks code that uses it: update every use in the repo and name the change in the commit message.
2. Update the spec, `specs/figma-descriptions/<kebab>.md` and the manifest. Write the condensed description to Figma, in the format from `.claude/commands/rollout-component.md`.
3. Run the inspector one last time and save the snapshot.
4. Run the checks:

```bash
npm run figma:sync-status -- <kebab>
node scripts/build-manifest.mjs --component <kebab> --stamp
node .claude/hooks/lint-tokens.mjs <component css>
npm run storybook:typecheck
cd apps/storybook && npm run test-storybook
```

5. Compare a screenshot of the story with the Figma playground, in light and dark.
6. When everything passes, run `npm run figma:accept -- <kebab>` to record this state of Figma and code as the last agreed version. Do it last, because any later edit counts as a change.

`figma:sync-status` must show no mismatch. If the user decides that Figma and code should differ, the check keeps showing it: record it under `knownDeviations` in the manifest, add `--allow-differences` to `figma:accept`, and say so in the handover. Never edit a snapshot by hand to make the check pass.

## 7. Hand over

Do not open a pull request. Commit one component at a time, take the latest `main`, run the checks from step 6 again if it brought changes, and push to `main`. Never force-push. Push only when every check passes, because nothing reviews the change after that. CI runs on `main`: if it fails, fix it before the next component.

Report what was cleaned up, what was applied, what was declined, the sync row, and anything left to do by hand in Figma. Then ask for the next link.

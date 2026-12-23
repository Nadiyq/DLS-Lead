# Figma Snapshots

What each component looked like in Figma when it was last refined: names, properties, options, defaults and variant matrix. One file per component, `<kebab>.json`.

Written by `/refine-component` from the output of `scripts/figma/inspect-component.js`. Do not edit by hand.

```bash
npm run figma:sync-status              # Table for all components that have a snapshot
npm run figma:sync-status -- <kebab>   # One component, exits 1 on a mismatch
npm run figma:accept -- <kebab>        # Record the current state of both sides as agreed
```

`agreed/<kebab>.json` holds the last agreed version of Figma and code. The sync status compares today's state with it to show which side changed.

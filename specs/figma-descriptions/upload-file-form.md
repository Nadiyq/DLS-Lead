# UploadFileForm

Category: form / template
React: `<UploadFileForm>`
Spec: specs/components/upload-file-form.md
TSX: apps/storybook/src/stories/upload-file-form/UploadFileForm.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/templates-uploadfileform--docs
Figma: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6891-10107

--------------------------------------------
## State implementation contract

This component uses: NONE on the card, which is a static surface.
The drop zone changes its border while files are dragged over it. Button states belong to the composed Button.
See: specs/foundations/motion.md, specs/tokens/motion-tokens.md.
--------------------------------------------

## Purpose

Ready-made upload card with a drag-and-drop zone, a browse button, and a file list showing progress, status and remove actions.

## Use when

- Uploading one or more files with visible progress
- Attaching documents to a request

## Do NOT use for

- Attaching a file in a message → use MessageComposer actions
- Showing a single progress value → use ProgressBar

## Figma → Code mapping

| Figma property | React prop | Values / Notes |
|---|---|---|
| header | title | Text |
| description | subtitle | Text |
| slot | slotContent | The Figma slot wraps the whole body (drop zone and file list). In code both are built in, and slotContent adds content between them. |

All other React props have no Figma property.
The card shadow is the Figma style `shadow/m`, which maps to `--dls-shadow-surface-md`.

## Anatomy

- Root and card: `.dls-upload-file-form`
- Header: title and subtitle
- Drop zone: `.dls-upload-file-form__dropzone` with title, description and upload `Button`
- Slot: `slotContent`
- File list: media, name, size, status badge, remove `Button`, and a progress bar while uploading

## Props / API

- `title`: `string`, default `"Upload files"`. Form title.
- `subtitle`: `string`, default `"Fill out the form below to schedule your appointment."`. Form subtitle.
- `dropzoneTitle`: `string`, default `"Drag & drop or browse files"`. Drop zone title.
- `dropzoneDescription`: `string`, default `"jpeg, png, pdf, up to 500 MB"`. Drop zone description.
- `uploadLabel`: `string`, default `"Upload"`. Upload button label.
- `files`: `FileItem[]`. List of files.
- `slotContent`: `React.ReactNode`. Extra slot content.
- `onFilesAdded`: `(files: FileList) => void`. Called when files are dropped or selected.
- `onFileRemove`: `(id: string) => void`. Called when a file is removed.
- `className`: `string`.

## Tokens used

- `--dls-color-border-base`
- `--dls-color-border-subtle`
- `--dls-color-intent-danger-subtle`
- `--dls-color-intent-danger-text`
- `--dls-color-intent-info-border`
- `--dls-color-intent-info-strong`
- `--dls-color-intent-info-subtle`
- `--dls-color-intent-info-text`
- `--dls-color-intent-success-base`
- `--dls-color-intent-success-subtle`
- `--dls-color-intent-success-text`
- `--dls-color-surface-base`
- `--dls-color-surface-muted`
- `--dls-color-text-primary`
- `--dls-color-text-secondary`
- `--dls-font-family`
- `--dls-font-weight-medium`
- `--dls-font-weight-normal`
- `--dls-font-weight-semibold`
- `--dls-radius-component-badge`
- `--dls-radius-component-card`
- `--dls-radius-component-item`
- `--dls-radius-component-progress-bar`
- `--dls-shadow-surface-md`
- `--dls-spacing-1`
- `--dls-spacing-10`
- `--dls-spacing-2`
- `--dls-spacing-3`
- `--dls-spacing-4`
- `--dls-spacing-6`
- `--dls-text-2xl-font-size`
- `--dls-text-2xl-line-height`
- `--dls-text-l-font-size`
- `--dls-text-l-line-height`
- `--dls-text-m-font-size`
- `--dls-text-m-line-height`
- `--dls-text-s-font-size`
- `--dls-text-s-line-height`

## States

- [data-drag-over] (drop zone)
- [data-status=complete] (file badge)
- [data-status=error] (file badge)

## Accessibility contract

- Keyboard users open the file picker with the upload Button; clicking elsewhere in the drop zone is a pointer shortcut.
- Each remove button is named "Remove" plus the file name.
- Title is an `h2`; place it under a page-level `h1`.
- The drop zone and the progress fill drop their transitions under `prefers-reduced-motion: reduce`.

## Composition rules

- Built from: Button.
- Do not nest a form template inside another form template, or place a dialog inside it.

## Known deviations

- **accessibility** (medium): The upload progress has no progressbar role, and status changes are not announced to screen readers.
- **composition** (medium): The status badge, progress bar and file icon are hand-built, while Figma uses the badge, progress-bar and icon-shape components.
- **validation** (medium): The drop zone description is text only. The form does not limit file type or size; the consumer must check files in onFilesAdded.
- **content** (low): The default subtitle is about scheduling an appointment, in both Figma and code. Pass subtitle for real use.
- **responsive** (medium): The card has a fixed width (516px) and does not adapt to narrow viewports.

## Code example

```tsx
<UploadFileForm
  subtitle="Attach supporting documents."
  files={[{ id: '1', name: 'Report.pdf', size: '8 MB', status: 'uploading', progress: 30 }]}
  onFilesAdded={(files) => startUpload(files)}
  onFileRemove={(id) => removeFile(id)}
/>
```

## Cross-references

- [button.md](../components/button.md)
- [progress-bar.md](../components/progress-bar.md)
- [badge.md](../components/badge.md)
- [icon-shape.md](../components/icon-shape.md)
- [item.md](../components/item.md)

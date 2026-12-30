# Calendar

Category: input / date picker
React: <Calendar>
Spec: specs/components/calendar.md
TSX: apps/storybook/src/stories/calendar/Calendar.tsx
Storybook: https://storybook.dlslead.com/?path=/docs/components-calendar--docs
Figma day button: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=143-11729
Figma calendar: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=143-11772
Figma footer: https://www.figma.com/design/oKckNLXwLm5fYEmdXaynYB/DLS-Lead?node-id=6597-19628

--------------------------------------------
## State implementation contract

Overlay state model for day cells. Day buttons are
transparent surfaces; hover uses overlay token.

- Day hover: bg → --dls-state-hover-overlay
- Day today: bg → --dls-color-intent-primary-subtle,
  border → --dls-color-intent-primary-border
- Day selected: bg → --dls-color-intent-neutral-base,
  text → --dls-color-intent-neutral-on-base
- Day in range (highlight): bg → --dls-state-pressed-overlay,
  one strip per week with round corners at its edges
- Day a click would add (preview): dashed line →
  --dls-color-border-strong
- Day disabled: text → --dls-color-text-disabled
- Focus-visible: ring → --dls-state-focus-ring-color
--------------------------------------------

## Purpose
Date picker panel supporting single date, date range
highlighting, closed days, and an optional footer with
time and buttons. Three views: date grid (7 columns, 4 to 6 weeks), month picker (3×4), year picker (4×4).
Header navigates months/years/year-ranges. Used internally
by DateField and CalendarRange.

## Use when
- Date selection in forms.
- Calendar dropdown in DateField.
- Range selection in CalendarRange.
- Standalone date picker.

## Do NOT use for
- Date range with two panels → use CalendarRange.
- Date text input only → use DateField.
- Time-only selection → use time picker components.

## Figma → Code mapping

### Figma component set: .calendar-day (143:11729)
| Figma property | React prop       | Values / Notes |
|----------------|------------------|----------------|
| state          | —                | normal/today/hover/focus/highlight/selected/preview/disabled/outside, with -start and -end for the edges of a strip. CSS data attrs: data-edge for the edges, + :hover/:focus-visible/:disabled in code. |
| date           | label (internal) | Day number text. In code, auto-generated from date grid. |

### Figma component set: calendar (143:11772)
| Figma property      | React prop | Values / Notes |
|---------------------|------------|----------------|
| view                | view       | date / month / year. |
| month               | month      | Title text in Figma, a Date in code. |
| month-name          | —          | The title. In code it is shown unless monthYearSelector is on. |
| month-year-selector | monthYearSelector | Month and year lists in the header. |
| footer              | footer     | Boolean in Figma, the buttons in code. The time is showTimePicker. |

### Figma component set: .calendar-footer (6597:19628)
| Figma property | React prop       | Values / Notes |
|----------------|------------------|----------------|
| vertical       | —                | Toggle. true (default) puts the buttons under the time, false puts everything in one row. Set by the calendar: CalendarRange follows its own orientation, the others are vertical. |
| time-picker    | showTimePicker   | boolean. Hour and minute. |
| am-pm          | amPm             | boolean. Off for a 24-hour clock. |
| actions        | footer           | Boolean in Figma, the buttons in code. |

### Code-only props — Calendar
| React prop       | Notes |
|------------------|-------|
| value            | Date, optional. Selected date. |
| valueEnd         | Date, optional. Range end date. |
| onSelect         | (date: Date) => void, optional. |
| month            | Date, optional. Controlled displayed month. |
| onMonthChange    | (date: Date) => void, optional. |
| min              | Date, optional. Minimum selectable date. |
| max              | Date, optional. Maximum selectable date. |
| isDateDisabled   | (date) => boolean, optional. Closes single days. |
| view             | "date" | "month" | "year", optional. |
| onViewChange     | (view: CalendarView) => void, optional. |
| hour             | string, default "09". |
| minute           | string, default "15". |
| period           | "AM" | "PM", default "AM". |
| onTimeChange     | (hour, minute, period) => void, optional. |
| className        | string, optional. |

Notes:
- Figma has three separate component sets (day, calendar,
  footer). In code, CalendarFooter is internal: products
  set it through the props of the three calendars.
- Every cell is a CalendarDay, also in the month and year
  views.
- Navigation icons: lucide-react ChevronLeft/ChevronRight.

## Anatomy
1. Root — <div class="dls-calendar">, panel container
   with border, radius, shadow.
2. Header — nav arrows (ChevronLeft/Right) + title button
   (month/year label, clickable to change view), or the
   month and year lists.
3. Weekday row — 7 column headers (Sun–Sat).
4. Day grid — 7 columns, only the weeks the month needs. data-today,
   data-selected, data-highlight, data-outside attributes.
5. Month grid — 3×4 grid of month cells (month view).
6. Year grid — 4×4 grid of year cells (year view).
7. Footer — <div class="dls-calendar-footer">, date view:
   time picker, Divider, buttons.

## Props / API
See code-only props table above.
- Ref forwarded to root <div>.

## Tokens used
L4 component tokens:
- --dls-radius-component-calendar (panel radius)
- --dls-radius-component-calendar-day (day/month/year cell radius)
- --dls-radius-component-button (nav button radius)

L2 semantic tokens:
- --dls-color-surface-base (panel bg)
- --dls-color-border-subtle (panel border)
- --dls-color-overlay-scrim (panel shadow)
- --dls-color-text-primary (day text, title)
- --dls-color-text-secondary (weekday headers)
- --dls-color-text-disabled (disabled days)
- --dls-color-text-placeholder (outside days)
- --dls-color-intent-primary-subtle (today bg)
- --dls-color-intent-primary-border (today border)
- --dls-color-intent-primary-text (today text)
- --dls-color-intent-neutral-base (selected bg)
- --dls-color-intent-neutral-on-base (selected text)
- --dls-color-intent-neutral-text (default day text)

L3 state tokens:
- --dls-state-hover-overlay (day hover)
- --dls-state-pressed-overlay (nav pressed, in-range)
- --dls-state-focus-ring-color (focus ring)

## States

### Figma representation
- day: normal / today / hover / focus / highlight / selected /
  preview / disabled / outside, highlight, selected and
  preview also as -start and -end
- calendar: composed view of header + grid

### Code implementation
- :hover:not(:disabled):not([data-selected]) — overlay bg.
- [data-today]:not([data-selected]) — primary subtle + border.
- [data-selected] — neutral-base + on-base text.
- [data-highlight] — pressed overlay bg.
- [data-preview] — dashed line, no bg.
- [data-edge=start|end|both] — round corners where the strip
  is closed.
- [data-outside] — placeholder text color.
- :disabled — disabled bg and text.
- :focus-visible — focus ring, z-index for layering.

## Accessibility contract
- Day cells are native <button> with aria-label (full
  date string) and aria-pressed for selected.
- Nav arrows are native <button> with aria-label
  (Previous/Next month/year).
- Title is a <button> with aria-label for view switching.
- Weekday headers are <span> (presentational).
- Keyboard: standard button Tab/Enter/Space for all
  interactive cells.
- Icons have aria-hidden="true".

## Composition rules
- Calendar is self-contained. Renders all views internally.
- Used inside DateField dropdown and CalendarRange.
- Footer buttons are passed in the footer prop, the time is
  turned on with showTimePicker.
- CalendarDay is the cell in all three calendars.

## Known deviations
- No L4 color tokens for calendar in tokens.json. Uses
  semantic and intent tokens directly. Only radius tokens
  exist as L4.
  Severity: low.

## Code example
<Calendar value={selectedDate} onSelect={setSelectedDate} />

<!-- With range highlighting -->
<Calendar
  value={rangeStart}
  valueEnd={rangeEnd}
  onSelect={handleSelect}
/>

<!-- With min/max constraints -->
<Calendar
  value={date}
  onSelect={setDate}
  min={new Date(2024, 0, 1)}
  max={new Date(2024, 11, 31)}
/>

## Cross-references
- CalendarDay (standalone day cell)
- CalendarRange (dual-panel range picker)
- CalendarPeriods (period selector)
- DateField (single date input + dropdown)
- DateRangeField (range input + dropdown)
- specs/components/calendar.md

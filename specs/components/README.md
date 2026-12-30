---
name: Component Specs Index
category: components
status: active
read_when:
  - choosing_component
  - editing_component
---

# Component Specs Index

These files document the DLS components that agents should reach for first. Storybook remains the source of truth for exact props, variants, examples, and states.

## Actions

| Need | Spec |
|---|---|
| Direct action | [button.md](button.md) |
| One or two buttons that finish a task | [actions.md](actions.md) |
| Segmented button set | [button-group.md](button-group.md) |
| Input with attached button | [input-group.md](input-group.md) |

## Data Display

| Need | Spec |
|---|---|
| Status or metadata pill | [badge.md](badge.md) |
| Internal chip content/action part | [chip.md](chip.md) |
| Interactive tag or editable value | [chip-regular.md](chip-regular.md) |
| User / entity image | [avatar.md](avatar.md) |
| Overlapping user group | [avatar-stack.md](avatar-stack.md) |
| Semantic icon badge | [icon-shape.md](icon-shape.md) |
| Standalone check indicator | [checkmark.md](checkmark.md) |
| Keyboard key display | [kbd.md](kbd.md) |
| Typographic primitive | [text.md](text.md) |

## Form Controls

| Need | Spec |
|---|---|
| Single-line text input | [text-field.md](text-field.md) |
| Text input with slots | [slot-field.md](slot-field.md) |
| Multi-line text input | [textarea.md](textarea.md) |
| Search input | [search-field.md](search-field.md) |
| Phone number input | [phone-field.md](phone-field.md) |
| Select / option picker | [dropdown.md](dropdown.md) |
| Multi-value token input | [chip-field.md](chip-field.md) |
| Single date picker | [date-field.md](date-field.md) |
| Date range picker | [date-range-field.md](date-range-field.md) |
| Calendar widget | [calendar.md](calendar.md) |
| Two-month range calendar | [calendar-range.md](calendar-range.md) |
| Preset period + calendar | [calendar-periods.md](calendar-periods.md) |
| OTP / verification code | [otp-field.md](otp-field.md) |
| Checkbox | [checkbox.md](checkbox.md) |
| Checkbox card | [checkbox-card.md](checkbox-card.md) |
| Radio button | [radiobutton.md](radiobutton.md) |
| Radio button card | [radiobutton-card.md](radiobutton-card.md) |
| Toggle switch | [switcher.md](switcher.md) |
| Toggle switch card | [switcher-card.md](switcher-card.md) |
| Numeric slider | [slider.md](slider.md) |
| Form field wrapper | [form-field.md](form-field.md) |

## Form Templates

| Need | Spec |
|---|---|
| Sign-in page | [login-form.md](login-form.md) |
| Registration page | [signup-form.md](signup-form.md) |
| Verification code page | [otp-form.md](otp-form.md) |
| Contact or feedback page | [contact-form.md](contact-form.md) |
| Appointment booking | [book-service-form.md](book-service-form.md) |
| File upload with progress | [upload-file-form.md](upload-file-form.md) |

## Feedback

| Need | Spec |
|---|---|
| Inline message banner | [alert.md](alert.md) |
| Blocking confirmation | [alert-dialog.md](alert-dialog.md) |
| Hover / focus hint | [tooltip.md](tooltip.md) |
| Indeterminate loading | [spinner.md](spinner.md) |
| Completion indicator | [progress-bar.md](progress-bar.md) |
| Loading placeholder | [skeleton.md](skeleton.md) |

## Layout & Containers

| Need | Spec |
|---|---|
| Content surface | [card.md](card.md) |
| Modal overlay | [dialog.md](dialog.md) |
| Collapsible section | [accordion.md](accordion.md) |
| Empty or zero state | [empty-state.md](empty-state.md) |
| Visual divider | [divider.md](divider.md) |
| Drag resize handle | [resizable.md](resizable.md) |
| Scrollbar indicator | [scroll.md](scroll.md) |
| Content slider | [carousel.md](carousel.md) |
| Standalone content row | [item.md](item.md) |

## Lists & Menus

| Need | Spec |
|---|---|
| List container | [list.md](list.md) |
| List or menu row | [list-item.md](list-item.md) |
| Right-click menu | [context-menu.md](context-menu.md) |
| Generic action menu | [dropdown-options.md](dropdown-options.md) |
| Account / profile menu | [dropdown-account.md](dropdown-account.md) |
| Searchable select | [dropdown-autocomplete.md](dropdown-autocomplete.md) |

## Tables

| Need | Spec |
|---|---|
| Full table | [table.md](table.md) |
| Table column | [table-column.md](table-column.md) |
| Table data cell | [table-cell.md](table-cell.md) |
| Table header cell | [table-header-cell.md](table-header-cell.md) |
| Table toolbar | [table-top-bar.md](table-top-bar.md) |
| Pagination | [pagination.md](pagination.md) |
| Filter trigger | [filter-chip.md](filter-chip.md) |
| Filter row container | [filters.md](filters.md) |
| Add filter picker | [dropdown-filters.md](dropdown-filters.md) |
| Column actions menu | [dropdown-column-actions.md](dropdown-column-actions.md) |
| Column visibility/reorder | [dropdown-columns.md](dropdown-columns.md) |
| Sort settings panel | [dropdown-sorting.md](dropdown-sorting.md) |
| Export settings panel | [dropdown-export.md](dropdown-export.md) |

## Navigation

| Need | Spec |
|---|---|
| Sidebar panel | [sidebar.md](sidebar.md) |
| Sidebar nav item | [sidebar-item.md](sidebar-item.md) |
| Collapsible nav group | [submenu.md](submenu.md) |
| App header bar | [top-bar.md](top-bar.md) |
| Breadcrumb trail | [breadcrumbs.md](breadcrumbs.md) |
| Local view switcher | [tabs.md](tabs.md) |

## Composition

| Need | Spec |
|---|---|
| Rich message editor | [message-composer.md](message-composer.md) |
| Button/action toolbar | [toolbar.md](toolbar.md) |

## Component Index

Generated from the public barrel `apps/storybook/src/stories/index.ts`. Every export name is listed so docs search and retrieval agents can find it.

- [Actions](actions.md): `Actions` from `apps/storybook/src/stories/actions/Actions.tsx`
- [Accordion](accordion.md): `Accordion` from `apps/storybook/src/stories/Accordion.tsx`; also exports `AccordionItem`
- [Alert](alert.md): `Alert` from `apps/storybook/src/stories/Alert.tsx`; also exports `InfoIcon`, `CheckCircleIcon`, `AlertTriangleIcon`, `XCircleIcon`
- [AlertDialog](alert-dialog.md): `AlertDialog` from `apps/storybook/src/stories/AlertDialog.tsx`; also exports `InfoIcon`, `CheckCircleIcon`, `AlertTriangleIcon`, `XCircleIcon`
- [Avatar](avatar.md): `Avatar` from `apps/storybook/src/stories/Avatar.tsx`; also exports `UserIcon`
- [AvatarStack](avatar-stack.md): `AvatarStack` from `apps/storybook/src/stories/AvatarStack.tsx`
- [Badge](badge.md): `Badge` from `apps/storybook/src/stories/Badge.tsx`
- [BadgeNotification](badge-notification.md): `BadgeNotification` from `apps/storybook/src/stories/badge/notification/BadgeNotification.tsx`
- [BadgeCounter](badge-counter.md): `BadgeCounter` from `apps/storybook/src/stories/badge/counter/BadgeCounter.tsx`
- Bar: `Bar` from `apps/storybook/src/stories/bar/Bar.tsx`; also exports `BAR_COUNTS`
- BarChart: `BarChart` from `apps/storybook/src/stories/bar-chart/BarChart.tsx`; also exports `BAR_CHART_TYPES`
- BarChartItem: `BarChartItem` from `apps/storybook/src/stories/bar-chart-item/BarChartItem.tsx`; also exports `BAR_CHART_ITEM_TYPES`
- [BookServiceForm](book-service-form.md): `BookServiceForm` from `apps/storybook/src/stories/book-service-form/BookServiceForm.tsx`
- [Breadcrumbs](breadcrumbs.md): `Breadcrumbs` from `apps/storybook/src/stories/breadcrumbs/Breadcrumbs.tsx`
- [Button](button.md): `Button` from `apps/storybook/src/stories/Button.tsx`; also exports `PlusIcon`
- [ButtonGroup](button-group.md): `ButtonGroup` from `apps/storybook/src/stories/button-group/ButtonGroup.tsx`
- [InputGroup](input-group.md): `InputGroup` from `apps/storybook/src/stories/input-group/InputGroup.tsx`
- [Calendar](calendar.md): `Calendar` from `apps/storybook/src/stories/calendar/Calendar.tsx`
- CalendarDay: `CalendarDay` from `apps/storybook/src/stories/calendar/CalendarDay.tsx`
- [CalendarPeriods](calendar-periods.md): `CalendarPeriods` from `apps/storybook/src/stories/calendar/CalendarPeriods.tsx`
- [CalendarRange](calendar-range.md): `CalendarRange` from `apps/storybook/src/stories/calendar/CalendarRange.tsx`
- [Card](card.md): `Card` from `apps/storybook/src/stories/card/Card.tsx`
- [Carousel](carousel.md): `Carousel` from `apps/storybook/src/stories/carousel/Carousel.tsx`
- CarouselArrow: `CarouselArrow` from `apps/storybook/src/stories/carousel/CarouselArrow.tsx`
- PaginationDots: `PaginationDots` from `apps/storybook/src/stories/pagination/PaginationDots.tsx`
- CarouselItem: `CarouselItem` from `apps/storybook/src/stories/carousel/CarouselItem.tsx`
- [Checkbox](checkbox.md): `Checkbox` from `apps/storybook/src/stories/checkbox/Checkbox.tsx`
- [CheckboxCard](checkbox-card.md): `CheckboxCard` from `apps/storybook/src/stories/checkbox/CheckboxCard.tsx`
- [Checkmark](checkmark.md): `Checkmark` from `apps/storybook/src/stories/checkmark/Checkmark.tsx`
- [Chip](chip.md): `Chip` from `apps/storybook/src/stories/chip/Chip.tsx`
- [ChipField](chip-field.md): `ChipField` from `apps/storybook/src/stories/chip-field/ChipField.tsx`
- [ChipRegular](chip-regular.md): `ChipRegular` from `apps/storybook/src/stories/chip/ChipRegular.tsx`
- [ContactForm](contact-form.md): `ContactForm` from `apps/storybook/src/stories/contact-form/ContactForm.tsx`
- [ContextMenu](context-menu.md): `ContextMenu` from `apps/storybook/src/stories/context-menu/ContextMenu.tsx`; also exports `ContextMenuItem`, `ContextMenuSubmenu`, `ContextMenuDivider`, `ContextMenuLabel`
- [DateField](date-field.md): `DateField` from `apps/storybook/src/stories/date-field/DateField.tsx`
- [DateRangeField](date-range-field.md): `DateRangeField` from `apps/storybook/src/stories/date-range-field/DateRangeField.tsx`
- [Dialog](dialog.md): `Dialog` from `apps/storybook/src/stories/dialog/Dialog.tsx`
- DonutChart: `DonutChart` from `apps/storybook/src/stories/donut-chart/DonutChart.tsx`; also exports `DONUT_CHART_SEGMENT_IDS`, `DONUT_CHART_LEGEND_ITEMS`
- Dot: `Dot` from `apps/storybook/src/stories/dot/Dot.tsx`; also exports `DOT_SIZES`, `DOT_INTENTS`
- [Dropdown](dropdown.md): `Dropdown` from `apps/storybook/src/stories/dropdown/Dropdown.tsx`
- [DropdownAccount](dropdown-account.md): `DropdownAccount` from `apps/storybook/src/stories/dropdown-account/DropdownAccount.tsx`
- [DropdownAutocomplete](dropdown-autocomplete.md): `DropdownAutocomplete` from `apps/storybook/src/stories/dropdown-autocomplete/DropdownAutocomplete.tsx`
- [DropdownColumnActions](dropdown-column-actions.md): `DropdownColumnActions` from `apps/storybook/src/stories/dropdown-column-actions/DropdownColumnActions.tsx`
- [DropdownColumns](dropdown-columns.md): `DropdownColumns` from `apps/storybook/src/stories/dropdown-columns/DropdownColumns.tsx`
- [DropdownExport](dropdown-export.md): `DropdownExport` from `apps/storybook/src/stories/dropdown-export/DropdownExport.tsx`
- [DropdownFilters](dropdown-filters.md): `DropdownFilters` from `apps/storybook/src/stories/dropdown-filters/DropdownFilters.tsx`
- [DropdownOptions](dropdown-options.md): `DropdownOptions` from `apps/storybook/src/stories/dropdown-options/DropdownOptions.tsx`
- [DropdownSorting](dropdown-sorting.md): `DropdownSorting` from `apps/storybook/src/stories/dropdown-sorting/DropdownSorting.tsx`
- [EmptyState](empty-state.md): `EmptyState` from `apps/storybook/src/stories/empty-state/EmptyState.tsx`
- [FilterChip](filter-chip.md): `FilterChip` from `apps/storybook/src/stories/filter-chip/FilterChip.tsx`
- [Filters](filters.md): `Filters` from `apps/storybook/src/stories/filters/Filters.tsx`
- [FormField](form-field.md): `FormField` from `apps/storybook/src/stories/form-field/FormField.tsx`
- Grid: `Grid` from `apps/storybook/src/stories/grid/Grid.tsx`
- [IconShape](icon-shape.md): `IconShape` from `apps/storybook/src/stories/icon-shape/IconShape.tsx`
- [TextField](text-field.md): `TextField` from `apps/storybook/src/stories/text-field/TextField.tsx`
- [Item](item.md): `Item` from `apps/storybook/src/stories/item/Item.tsx`
- [Kbd](kbd.md): `Kbd` from `apps/storybook/src/stories/kbd/Kbd.tsx`; also exports `KbdGroup`
- LegendGroup: `LegendGroup` from `apps/storybook/src/stories/legend-group/LegendGroup.tsx`; also exports `LEGEND_GROUP_DEFAULT_ITEMS`
- LegendItem: `LegendItem` from `apps/storybook/src/stories/legend-item/LegendItem.tsx`; also exports `LEGEND_ITEM_COLORS`, `LEGEND_ITEM_TONES`
- [List](list.md): `List` from `apps/storybook/src/stories/list-item/List.tsx`
- [ListItem](list-item.md): `ListItem` from `apps/storybook/src/stories/list-item/ListItem.tsx`
- [LoginForm](login-form.md): `LoginForm` from `apps/storybook/src/stories/login-form/LoginForm.tsx`
- [MessageComposer](message-composer.md): `MessageComposer` from `apps/storybook/src/stories/message-composer/MessageComposer.tsx`
- [OtpForm](otp-form.md): `OtpForm` from `apps/storybook/src/stories/otp-form/OtpForm.tsx`
- [OtpField](otp-field.md): `OtpField` from `apps/storybook/src/stories/otp-field/OtpField.tsx`
- [Pagination](pagination.md): `Pagination` from `apps/storybook/src/stories/pagination/Pagination.tsx`; also exports `PaginationPage`, `PaginationArrow`, `PaginationItemsPerPage`
- [PasswordField](password-field.md): `PasswordField` from `apps/storybook/src/stories/password-field/PasswordField.tsx`
- [PhoneField](phone-field.md): `PhoneField` from `apps/storybook/src/stories/phone-field/PhoneField.tsx`
- Pie: `Pie` from `apps/storybook/src/stories/pie/Pie.tsx`; also exports `PIE_SEGMENT_IDS`, `PIE_SEGMENTS`, `PIE_SEGMENT_PATHS`
- PieChart: `PieChart` from `apps/storybook/src/stories/pie-chart/PieChart.tsx`; also exports `PIE_CHART_LEGEND_ITEMS`
- PieChartLabels: `PieChartLabels` from `apps/storybook/src/stories/pie-chart-labels/PieChartLabels.tsx`; also exports `PIE_CHART_LABEL_SLOTS`, `PIE_CHART_LABEL_COLORS`, `PIE_CHART_LABEL_TONES`, `PIE_CHART_LABELS_DEFAULT_ITEMS`
- [ProgressBar](progress-bar.md): `ProgressBar` from `apps/storybook/src/stories/progress-bar/ProgressBar.tsx`
- [Radiobutton](radiobutton.md): `Radiobutton` from `apps/storybook/src/stories/radiobutton/Radiobutton.tsx`
- [RadiobuttonCard](radiobutton-card.md): `RadiobuttonCard` from `apps/storybook/src/stories/radiobutton/RadiobuttonCard.tsx`
- [Resizable](resizable.md): `Resizable` from `apps/storybook/src/stories/resizable/Resizable.tsx`
- [Scroll](scroll.md): `Scroll` from `apps/storybook/src/stories/scroll/Scroll.tsx`
- [SearchField](search-field.md): `SearchField` from `apps/storybook/src/stories/search-field/SearchField.tsx`
- [Divider](divider.md): `Divider` from `apps/storybook/src/stories/divider/Divider.tsx`
- [Sidebar](sidebar.md): `Sidebar` from `apps/storybook/src/stories/sidebar/Sidebar.tsx`; also exports `SidebarGroup`, `SidebarDivider`
- [SidebarItem](sidebar-item.md): `SidebarItem` from `apps/storybook/src/stories/sidebar-item/SidebarItem.tsx`
- [SignupForm](signup-form.md): `SignupForm` from `apps/storybook/src/stories/signup-form/SignupForm.tsx`
- [Skeleton](skeleton.md): `Skeleton` from `apps/storybook/src/stories/skeleton/Skeleton.tsx`
- [Slider](slider.md): `Slider` from `apps/storybook/src/stories/slider/Slider.tsx`
- [SliderItem](slider-item.md): `SliderItem` from `apps/storybook/src/stories/slider-item/SliderItem.tsx`
- [SlotField](slot-field.md): `SlotField` from `apps/storybook/src/stories/slot-field/SlotField.tsx`
- [Spinner](spinner.md): `Spinner` from `apps/storybook/src/stories/spinner/Spinner.tsx`
- [Submenu](submenu.md): `Submenu` from `apps/storybook/src/stories/submenu/Submenu.tsx`
- SummaryItem: `SummaryItem` from `apps/storybook/src/stories/summary-item/SummaryItem.tsx`
- [Switcher](switcher.md): `Switcher` from `apps/storybook/src/stories/switcher/Switcher.tsx`
- [SwitcherCard](switcher-card.md): `SwitcherCard` from `apps/storybook/src/stories/switcher/SwitcherCard.tsx`
- [Table](table.md): `Table` from `apps/storybook/src/stories/table/Table.tsx`
- [TableCell](table-cell.md): `TableCell` from `apps/storybook/src/stories/table-cell/TableCell.tsx`
- [TableColumn](table-column.md): `TableColumn` from `apps/storybook/src/stories/table-column/TableColumn.tsx`
- [TableHeaderCell](table-header-cell.md): `TableHeaderCell` from `apps/storybook/src/stories/table-header-cell/TableHeaderCell.tsx`
- [TableTopBar](table-top-bar.md): `TableTopBar` from `apps/storybook/src/stories/table-top-bar/TableTopBar.tsx`
- [Tabs](tabs.md): `Tabs` from `apps/storybook/src/stories/tabs/Tabs.tsx`
- [Text](text.md): `Text` from `apps/storybook/src/stories/text/Text.tsx`
- [Textarea](textarea.md): `Textarea` from `apps/storybook/src/stories/textarea/Textarea.tsx`
- [Toolbar](toolbar.md): `Toolbar` from `apps/storybook/src/stories/toolbar/Toolbar.tsx`; also exports `ToolbarGroup`
- [Tooltip](tooltip.md): `Tooltip` from `apps/storybook/src/stories/tooltip/Tooltip.tsx`
- TooltipGroup: `TooltipGroup` from `apps/storybook/src/stories/tooltip-group/TooltipGroup.tsx`; also exports `TOOLTIP_GROUP_POINTER_PLACEMENTS`, `TOOLTIP_GROUP_DEFAULT_ITEMS`
- TooltipItem: `TooltipItem` from `apps/storybook/src/stories/tooltip-item/TooltipItem.tsx`
- [TopBar](top-bar.md): `TopBar` from `apps/storybook/src/stories/top-bar/TopBar.tsx`
- TrendChart: `TrendChart` from `apps/storybook/src/stories/trend-chart/TrendChart.tsx`; also exports `TREND_CHART_TYPES`
- [UploadFileForm](upload-file-form.md): `UploadFileForm` from `apps/storybook/src/stories/upload-file-form/UploadFileForm.tsx`

## Storybook-First Rule

Before using a component in code:

1. Read the component spec.
2. Run `docs-list` from the `dls-lead-storybook` MCP server.
3. Run `docs-show` for the exact component.
4. Use only documented props, variants, states, and examples.

If Storybook documents a component that does not yet have a spec file, follow [../patterns/component-selection.md](../patterns/component-selection.md), then stop and ask before inventing usage rules.

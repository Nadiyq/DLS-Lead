import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Calendar } from './Calendar';
import type { TimePeriod } from './CalendarRange';
import { Button } from '../Button';
import type { CalendarView } from './Calendar';
import { Card } from '../card/Card';
import { DateField } from '../date-field/DateField';
import { Fit, Section } from '../_helpers/StoryLayout';
import { expect, userEvent } from 'storybook/test';

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    value: new Date(2026, 5, 15),
    month: new Date(2026, 5, 1),
  },
};

// ---------------------------------------------------------------------------
// With selected date — June 2026 with 25th selected
// ---------------------------------------------------------------------------

export const WithSelectedDate: Story = {
  args: {
    value: new Date(2026, 5, 25),
    month: new Date(2026, 5, 1),
  },
};

// ---------------------------------------------------------------------------
// With range — selected start + end with highlighted days between
// ---------------------------------------------------------------------------

export const WithRange: Story = {
  render: () => (
    <Calendar
      value={new Date(2026, 5, 10)}
      valueEnd={new Date(2026, 5, 20)}
      month={new Date(2026, 5, 1)}
    />
  ),
};

// ---------------------------------------------------------------------------
// With min/max — some dates disabled
// ---------------------------------------------------------------------------

export const WithMinMax: Story = {
  render: () => (
    <Calendar
      month={new Date(2026, 5, 1)}
      min={new Date(2026, 5, 5)}
      max={new Date(2026, 5, 25)}
    />
  ),
};

// ---------------------------------------------------------------------------
// Today — highlights today's date
// ---------------------------------------------------------------------------

export const Today: Story = {
  render: () => {
    const [selected, setSelected] = React.useState<Date | undefined>(undefined);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', alignItems: 'center' }}>
        <Calendar value={selected} onSelect={setSelected} />
        <span
          style={{
            fontFamily: 'var(--dls-font-family)',
            fontSize: 13,
            color: 'var(--dls-color-text-secondary)',
          }}
        >
          {selected ? `Selected: ${selected.toLocaleDateString()}` : 'Click a date to select'}
        </span>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Month picker
// ---------------------------------------------------------------------------

export const MonthPicker: Story = {
  args: {
    view: 'month',
    value: new Date(2026, 11, 1),
    month: new Date(2026, 0, 1),
  },
};

// ---------------------------------------------------------------------------
// Year picker
// ---------------------------------------------------------------------------

export const YearPicker: Story = {
  args: {
    view: 'year',
    value: new Date(2033, 0, 1),
    month: new Date(2026, 0, 1),
  },
};

// ---------------------------------------------------------------------------
// All views
// ---------------------------------------------------------------------------

export const AllViews: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dls-spacing-8)', alignItems: 'flex-start' }}>
      <Section layout="flat" size="s" title="Date">
        <Calendar
          value={new Date(2026, 5, 25)}
          month={new Date(2026, 5, 1)}
          view="date"
        />
      </Section>
      <Section layout="flat" size="s" title="Month">
        <Calendar
          value={new Date(2026, 11, 1)}
          month={new Date(2026, 0, 1)}
          view="month"
        />
      </Section>
      <Section layout="flat" size="s" title="Year">
        <Calendar
          value={new Date(2033, 0, 1)}
          month={new Date(2026, 0, 1)}
          view="year"
        />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Interactive — click month title to switch views
// ---------------------------------------------------------------------------

export const InteractiveViews: Story = {
  render: () => {
    const [view, setView] = React.useState<CalendarView>('date');
    const [selected, setSelected] = React.useState<Date>(new Date(2026, 5, 25));
    const [month, setMonth] = React.useState<Date>(new Date(2026, 5, 1));

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', alignItems: 'center' }}>
        <Calendar
          view={view}
          onViewChange={setView}
          value={selected}
          month={month}
          onMonthChange={setMonth}
          onSelect={(d) => { setSelected(d); }}
        />
        <span
          style={{
            fontFamily: 'var(--dls-font-family)',
            fontSize: 13,
            color: 'var(--dls-color-text-secondary)',
          }}
        >
          View: {view} | Selected: {selected.toLocaleDateString()}
        </span>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Use cases, same content as the playground on the Calendar page in Figma
// ---------------------------------------------------------------------------

const JUNE = new Date(2026, 5, 1);
const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

/** A calendar that keeps its own date and time, so every example can be tried */
const LiveCalendar = ({ day, time = ['09', '15'], ...props }: React.ComponentProps<typeof Calendar> & { day: number; time?: [string, string] }) => {
  const [value, setValue] = React.useState(new Date(2026, 5, day));
  const [month, setMonth] = React.useState(JUNE);
  const [clock, setClock] = React.useState<{ hour: string; minute: string; period: TimePeriod }>({ hour: time[0], minute: time[1], period: 'AM' });
  return (
    <Calendar
      {...props}
      {...clock}
      value={value}
      onSelect={setValue}
      month={month}
      onMonthChange={setMonth}
      onTimeChange={(hour, minute, period) => setClock({ hour, minute, period })}
    />
  );
};

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => {
    const [dueDate, setDueDate] = React.useState<Date | undefined>(new Date(2026, 5, 25));
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
        <Card variant="outline" title="Pick one date" description="Opens from a date field and closes on click. No footer needed.">
          <Fit steps={6}>
            <DateField label="Due date" selectedDate={dueDate} onDateSelect={setDueDate} onClear={() => setDueDate(undefined)} />
          </Fit>
        </Card>

        <Card variant="outline" title="Reach a far date fast" description="Month and year lists replace the title, for a birthday or an old invoice.">
          <LiveCalendar day={25} monthYearSelector />
        </Card>

        <Card variant="outline" title="Some days are closed" description="Weekends cannot be picked, for a delivery or an office visit.">
          <LiveCalendar day={25} isDateDisabled={isWeekend} />
        </Card>

        <Card variant="outline" title="Date and time" description="Both are set in one place, then confirmed: schedule a meeting.">
          <LiveCalendar
            day={18}
            showTimePicker
            footer={<><Button variant="outline">Cancel</Button><Button variant="filled">Schedule</Button></>}
          />
        </Card>

        <Card variant="outline" title="Confirm before it changes" description="Buttons only, when a new date affects other people.">
          <LiveCalendar
            day={30}
            footer={<><Button variant="outline">Cancel</Button><Button variant="filled">Move launch</Button></>}
          />
        </Card>

        <Card variant="outline" title="Time without buttons" description="Every change is saved right away: a reminder.">
          <LiveCalendar day={16} showTimePicker />
        </Card>

        <Card variant="outline" title="24-hour clock" description="Without AM and PM, for countries that count hours to 24.">
          <LiveCalendar day={25} showTimePicker amPm={false} time={['14', '30']} />
        </Card>

        <Card variant="outline" title="Month only" description="For a billing month. Also opens from the calendar title.">
          <Calendar view="month" month={JUNE} value={new Date(2026, 5, 25)} />
        </Card>

        <Card variant="outline" title="Year only" description="For a report year. Also opens from the year above the months.">
          <Calendar view="year" month={JUNE} value={new Date(2026, 5, 25)} />
        </Card>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Closed days: weekends and everything outside the limits
// ---------------------------------------------------------------------------

export const ClosedDays: Story = {
  render: () => <LiveCalendar day={18} min={new Date(2026, 5, 15)} max={new Date(2026, 5, 26)} isDateDisabled={isWeekend} />,
  play: async ({ canvas }) => {
    const day = (name: string) => canvas.getByRole('button', { name });
    await expect(day('Friday, June 12, 2026')).toBeDisabled();
    await expect(day('Saturday, June 20, 2026')).toBeDisabled();
    await userEvent.click(day('Monday, June 22, 2026'));
    await expect(day('Monday, June 22, 2026')).toHaveAttribute('aria-pressed', 'true');
  },
};

// ---------------------------------------------------------------------------
// Month and year lists: only the weeks of the chosen month are drawn
// ---------------------------------------------------------------------------

export const MonthAndYearLists: Story = {
  render: () => <LiveCalendar day={25} monthYearSelector />,
  play: async ({ canvas, canvasElement }) => {
    const cells = () => canvasElement.querySelectorAll('.dls-calendar-day').length;
    await expect(cells()).toBe(35);
    await userEvent.click(canvas.getByRole('button', { name: 'Jun' }));
    await userEvent.click(canvas.getByRole('option', { name: 'Aug' }));
    await expect(canvas.getByRole('button', { name: 'Monday, August 31, 2026' })).toBeVisible();
    await expect(cells()).toBe(42);
  },
};

// ---------------------------------------------------------------------------
// Time: the hours follow the clock
// ---------------------------------------------------------------------------

export const TwentyFourHourClock: Story = {
  render: () => <LiveCalendar day={25} showTimePicker amPm={false} time={['14', '30']} />,
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('AM')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: '14' }));
    await userEvent.click(canvas.getAllByRole('option', { name: '23' })[0]);
    await expect(canvas.getByRole('button', { name: '23' })).toHaveAttribute('aria-haspopup', 'listbox');
  },
};

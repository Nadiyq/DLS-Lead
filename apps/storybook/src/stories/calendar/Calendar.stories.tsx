import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Calendar } from './Calendar';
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

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => {
    const [dueDate, setDueDate] = React.useState<Date | undefined>(new Date(2026, 5, 25));
    const [delivery, setDelivery] = React.useState(new Date(2026, 5, 18));
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
        <Card type="outline" title="Pick one date" description="Opens from a date field and closes on click. No footer needed.">
          <Fit steps={6}>
            <DateField label="Due date" selectedDate={dueDate} onDateSelect={setDueDate} onClear={() => setDueDate(undefined)} />
          </Fit>
        </Card>

        <Card type="outline" title="Only some dates are open" description="Dates before and after the delivery window cannot be picked.">
          <Calendar month={JUNE} value={delivery} onSelect={setDelivery} min={new Date(2026, 5, 15)} max={new Date(2026, 5, 26)} />
        </Card>

        <Card type="outline" title="Month only" description="For a billing month. Also opens from the calendar title.">
          <Calendar view="month" month={JUNE} value={new Date(2026, 5, 25)} />
        </Card>

        <Card type="outline" title="Year only" description="For a report year. Also opens from the year above the months.">
          <Calendar view="year" month={JUNE} value={new Date(2026, 5, 25)} />
        </Card>
      </div>
    );
  },
  play: async ({ canvas }) => {
    const closed = canvas.getByRole('button', { name: 'Friday, June 12, 2026' });
    await expect(closed).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', { name: 'Monday, June 22, 2026' }));
    await expect(canvas.getByRole('button', { name: 'Monday, June 22, 2026' })).toHaveAttribute('aria-pressed', 'true');
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { CalendarPeriods } from './CalendarPeriods';
import type { PeriodOption } from './CalendarPeriods';
import type { TimePeriod } from './CalendarRange';
import { expect, userEvent } from 'storybook/test';
import { Button } from '../Button';
import { Card } from '../card/Card';

const meta = {
  title: 'Components/CalendarPeriods',
  component: CalendarPeriods,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof CalendarPeriods>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const fixedToday = new Date(2026, 5, 15); // June 15, 2026

const defaultPeriods: PeriodOption[] = [
  { value: '7d', label: 'Last 7 days', startDate: new Date(2026, 5, 8), endDate: new Date(2026, 5, 15) },
  { value: '14d', label: 'Last 14 days', startDate: new Date(2026, 5, 1), endDate: new Date(2026, 5, 15) },
  { value: '30d', label: 'Last 30 days', startDate: new Date(2026, 4, 16), endDate: new Date(2026, 5, 15) },
  { value: '3m', label: 'Last 3 months', startDate: new Date(2026, 2, 15), endDate: new Date(2026, 5, 15) },
  { value: '12m', label: 'Last 12 months', startDate: new Date(2025, 5, 15), endDate: new Date(2026, 5, 15) },
  { value: 'all', label: 'All time' },
  { value: 'custom', label: 'Custom' },
];

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    periods: defaultPeriods,
    today: fixedToday,
  },
  render: () => {
    const [period, setPeriod] = React.useState('7d');
    const [start, setStart] = React.useState<Date | null>(new Date(2026, 5, 8));
    const [end, setEnd] = React.useState<Date | null>(new Date(2026, 5, 15));

    return (
      <CalendarPeriods
        periods={defaultPeriods}
        selectedPeriod={period}
        onPeriodChange={(val, s, e) => {
          setPeriod(val);
          if (s && e) { setStart(s); setEnd(e); }
        }}
        startDate={start}
        endDate={end}
        onRangeChange={(s, e) => {
          setStart(s);
          setEnd(e);
          setPeriod('custom');
        }}
        today={fixedToday}
      />
    );
  },
};

// ---------------------------------------------------------------------------
// With footer
// ---------------------------------------------------------------------------

export const WithFooter: Story = {
  args: {
    periods: defaultPeriods,
    selectedPeriod: '14d',
    startDate: new Date(2026, 5, 1),
    endDate: new Date(2026, 5, 15),
    today: fixedToday,
  },
  render: (args) => {
    const [time, setTime] = React.useState<{ hour: string; minute: string; period: TimePeriod }>({ hour: '09', minute: '15', period: 'AM' });
    return (
      <CalendarPeriods
        {...args}
        showTimePicker
        {...time}
        onTimeChange={(hour, minute, period) => setTime({ hour, minute, period })}
        footer={
          <>
            <Button variant="outline" size="m">Cancel</Button>
            <Button variant="filled" size="m">Confirm</Button>
          </>
        }
      />
    );
  },
  // Every date is on screen once: 30 days of June and 31 of July
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.dls-calendar-day').length).toBe(61);
    await userEvent.click(canvas.getByRole('button', { name: 'Next month' }));
    await expect(canvas.getByText('August 2026')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Previous month' }));
    await expect(canvas.getByText('June 2026')).toBeVisible();
  },
};

// ---------------------------------------------------------------------------
// Interactive
// ---------------------------------------------------------------------------

export const Interactive: Story = {
  args: {
    periods: defaultPeriods,
    today: fixedToday,
  },
  render: () => {
    const [period, setPeriod] = React.useState('7d');
    const [start, setStart] = React.useState<Date | null>(new Date(2026, 5, 8));
    const [end, setEnd] = React.useState<Date | null>(new Date(2026, 5, 15));
    const [time, setTime] = React.useState<{ hour: string; minute: string; period: TimePeriod }>({ hour: '09', minute: '15', period: 'AM' });

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', alignItems: 'center' }}>
        <CalendarPeriods
          periods={defaultPeriods}
          selectedPeriod={period}
          onPeriodChange={(val, s, e) => {
            setPeriod(val);
            if (s && e) { setStart(s); setEnd(e); }
          }}
          startDate={start}
          endDate={end}
          onRangeChange={(s, e) => {
            setStart(s);
            setEnd(e);
            setPeriod('custom');
          }}
          today={fixedToday}
          showTimePicker
          {...time}
          onTimeChange={(hour, minute, p) => setTime({ hour, minute, period: p })}
          footer={
            <>
              <Button variant="outline" size="m">Cancel</Button>
              <Button variant="filled" size="m">Confirm</Button>
            </>
          }
        />
        <span style={{ fontFamily: 'var(--dls-font-family)', fontSize: 13, color: 'var(--dls-color-text-secondary)' }}>
          Period: {period}
          {start && end ? ` | ${start.toLocaleDateString()} – ${end.toLocaleDateString()} ${time.hour}:${time.minute} ${time.period}` : ''}
        </span>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// No selection
// ---------------------------------------------------------------------------

export const NoSelection: Story = {
  args: {
    periods: defaultPeriods,
    today: fixedToday,
  },
};

// ---------------------------------------------------------------------------
// Use cases, same content as the playground on the Calendar page in Figma
// ---------------------------------------------------------------------------

const useCaseToday = new Date(2026, 5, 12);

const analyticsPeriods: PeriodOption[] = [
  { value: '7d', label: 'Last 7 days', startDate: new Date(2026, 5, 6), endDate: useCaseToday },
  { value: '14d', label: 'Last 14 days', startDate: new Date(2026, 4, 30), endDate: useCaseToday },
  { value: '30d', label: 'Last 30 days', startDate: new Date(2026, 4, 14), endDate: useCaseToday },
  { value: '3m', label: 'Last 3 months', startDate: new Date(2026, 2, 13), endDate: useCaseToday },
  { value: '12m', label: 'Last 12 months', startDate: new Date(2025, 5, 13), endDate: useCaseToday },
  { value: 'all', label: 'All time' },
  { value: 'custom', label: 'Custom' },
];

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  args: {
    periods: analyticsPeriods,
  },
  render: () => {
    const [period, setPeriod] = React.useState('7d');
    const [start, setStart] = React.useState<Date | null>(new Date(2026, 5, 6));
    const [end, setEnd] = React.useState<Date | null>(useCaseToday);
    return (
      <Card variant="outline" title="Ready-made periods" description="One click for the usual ranges, the calendar for a custom one: analytics.">
        <CalendarPeriods
          periods={analyticsPeriods}
          selectedPeriod={period}
          onPeriodChange={(value, s, e) => { setPeriod(value); if (s && e) { setStart(s); setEnd(e); } }}
          startDate={start}
          endDate={end}
          onRangeChange={(s, e) => { setStart(s); setEnd(e); setPeriod('custom'); }}
          today={useCaseToday}
          footer={<><Button variant="outline">Cancel</Button><Button variant="filled">Apply</Button></>}
        />
      </Card>
    );
  },
};

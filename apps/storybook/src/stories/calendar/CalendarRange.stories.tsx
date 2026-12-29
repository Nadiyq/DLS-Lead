import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { CalendarRange } from './CalendarRange';
import type { TimePeriod } from './CalendarRange';
import { expect, userEvent } from 'storybook/test';
import { Button } from '../Button';
import { Card } from '../card/Card';
import { DateRangeField } from '../date-range-field/DateRangeField';
import { Section } from '../_helpers/StoryLayout';

const meta = {
  title: 'Components/CalendarRange',
  component: CalendarRange,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof CalendarRange>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const fixedToday = new Date(2026, 5, 15); // June 15, 2026

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    today: fixedToday,
    orientation: 'horizontal',
  },
};

// ---------------------------------------------------------------------------
// With selected range
// ---------------------------------------------------------------------------

export const WithSelectedRange: Story = {
  args: {
    startDate: new Date(2026, 5, 10),
    endDate: new Date(2026, 5, 22),
    today: fixedToday,
  },
};

// ---------------------------------------------------------------------------
// Both orientations
// ---------------------------------------------------------------------------

export const AllOrientations: Story = {
  args: {
    today: fixedToday,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-8)' }}>
      <Section layout="flat" size="s" title="Horizontal">
        <CalendarRange
          today={fixedToday}
          startDate={new Date(2026, 5, 10)}
          endDate={new Date(2026, 6, 5)}
          orientation="horizontal"
        />
      </Section>
      <Section layout="flat" size="s" title="Vertical">
        <CalendarRange
          today={fixedToday}
          startDate={new Date(2026, 5, 10)}
          endDate={new Date(2026, 6, 5)}
          orientation="vertical"
        />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// With footer actions
// ---------------------------------------------------------------------------

export const WithFooter: Story = {
  args: {
    today: fixedToday,
    startDate: new Date(2026, 5, 10),
    endDate: new Date(2026, 5, 22),
  },
  render: () => {
    const [hr, setHr] = React.useState('09');
    const [min, setMin] = React.useState('15');
    const [per, setPer] = React.useState<TimePeriod>('AM');
    return (
      <CalendarRange
        today={fixedToday}
        startDate={new Date(2026, 5, 10)}
        endDate={new Date(2026, 5, 22)}
        showTimePicker
        hour={hr}
        minute={min}
        period={per}
        onTimeChange={(h, m, p) => { setHr(h); setMin(m); setPer(p); }}
        footer={
          <>
            <Button variant="outline" size="m">Cancel</Button>
            <Button variant="filled" size="m">Confirm</Button>
          </>
        }
      />
    );
  },
};

// ---------------------------------------------------------------------------
// With min/max
// ---------------------------------------------------------------------------

export const WithMinMax: Story = {
  args: {
    today: fixedToday,
    min: new Date(2026, 5, 1),
    max: new Date(2026, 6, 31),
  },
};

// ---------------------------------------------------------------------------
// Interactive
// ---------------------------------------------------------------------------

export const Interactive: Story = {
  args: {
    today: fixedToday,
  },
  render: () => {
    const [start, setStart] = React.useState<Date | null>(null);
    const [end, setEnd] = React.useState<Date | null>(null);
    const [hr, setHr] = React.useState('09');
    const [min, setMin] = React.useState('15');
    const [per, setPer] = React.useState<TimePeriod>('AM');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', alignItems: 'center' }}>
        <CalendarRange
          today={fixedToday}
          startDate={start}
          endDate={end}
          onRangeChange={(s, e) => { setStart(s); setEnd(e); }}
          showTimePicker
          hour={hr}
          minute={min}
          period={per}
          onTimeChange={(h, m, p) => { setHr(h); setMin(m); setPer(p); }}
          footer={
            <>
              <Button variant="outline" size="m">Cancel</Button>
              <Button variant="filled" size="m">Confirm</Button>
            </>
          }
        />
        <span style={{ fontFamily: 'var(--dls-font-family)', fontSize: 13, color: 'var(--dls-color-text-secondary)' }}>
          {start && end
            ? `${start.toLocaleDateString()} – ${end.toLocaleDateString()} ${hr}:${min} ${per}`
            : start
              ? `Start: ${start.toLocaleDateString()} → pick end date`
              : 'Click to select a range'}
        </span>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Every date is on screen once, also when the range runs into the next month
// ---------------------------------------------------------------------------

export const RangeOverTwoMonths: Story = {
  render: () => {
    const [start, setStart] = React.useState<Date | null>(null);
    const [end, setEnd] = React.useState<Date | null>(null);
    return <CalendarRange today={fixedToday} startDate={start} endDate={end} onRangeChange={(s, e) => { setStart(s); setEnd(e); }} />;
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.dls-calendar-day').length).toBe(61);
    const day = (name: string) => canvas.getByRole('button', { name });
    const count = (selector: string) => canvasElement.querySelectorAll(selector).length;

    // The days up to the pointer are outlined before the end is picked
    await userEvent.click(day('Wednesday, June 3, 2026'));
    await userEvent.hover(day('Friday, July 3, 2026'));
    await expect(count('[data-preview]')).toBe(30);
    await userEvent.click(day('Friday, July 3, 2026'));
    await expect(count('[data-preview]')).toBe(0);
    await expect(count('[data-highlight]')).toBe(31);
    await expect(canvas.getAllByRole('button', { pressed: true }).length).toBe(2);

    // The strip is closed where a month ends and starts
    await expect(day('Tuesday, June 30, 2026')).toHaveAttribute('data-edge', 'end');
    await expect(day('Wednesday, July 1, 2026')).toHaveAttribute('data-edge', 'start');

    // The next click moves the start and keeps the end
    await userEvent.click(day('Wednesday, June 17, 2026'));
    await expect(count('[data-highlight]')).toBe(17);
    await userEvent.click(day('Friday, July 3, 2026'));
  },
};

// ---------------------------------------------------------------------------
// Monday start
// ---------------------------------------------------------------------------

export const MondayStart: Story = {
  args: {
    today: fixedToday,
    weekStartsOn: 1,
    startDate: new Date(2026, 5, 10),
    endDate: new Date(2026, 5, 22),
  },
};

// ---------------------------------------------------------------------------
// Use cases, same content as the playground on the Calendar page in Figma
// ---------------------------------------------------------------------------

const useCaseToday = new Date(2026, 5, 12);

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => {
    const [start, setStart] = React.useState<Date | null>(new Date(2026, 5, 25));
    const [end, setEnd] = React.useState<Date | null>(new Date(2026, 6, 15));
    const [time, setTime] = React.useState<{ hour: string; minute: string; period: TimePeriod }>({ hour: '09', minute: '15', period: 'AM' });
    const [open, setOpen] = React.useState<[Date | null, Date | null]>([new Date(2026, 5, 25), null]);
    const range = {
      today: useCaseToday,
      startDate: start,
      endDate: end,
      onRangeChange: (s: Date | null, e: Date | null) => { setStart(s); setEnd(e); },
    };
    const timePicker = {
      showTimePicker: true,
      ...time,
      onTimeChange: (hour: string, minute: string, period: TimePeriod) => setTime({ hour, minute, period }),
    };
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 600px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
        <Card variant="outline" title="Range with time" description="Start, end and hour together: book a room or a maintenance window.">
          <CalendarRange
            {...range}
            {...timePicker}
            footer={<><Button variant="outline">Cancel</Button><Button variant="filled">Book</Button></>}
          />
        </Card>

        <Card variant="outline" title="Filter a report" description="The range opens under the field in the toolbar, and the field shows both dates.">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-0-5)' }}>
            <DateRangeField startDate={start ?? undefined} endDate={end ?? undefined} />
            <CalendarRange
              {...range}
              footer={<><Button variant="outline">Cancel</Button><Button variant="filled">Apply</Button></>}
            />
          </div>
        </Card>

        <Card variant="outline" title="Range on a narrow screen" description="The months go one under the other. With and without a footer.">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'var(--dls-spacing-4)' }}>
            <CalendarRange {...range} orientation="vertical" />
            <CalendarRange
              {...range}
              {...timePicker}
              orientation="vertical"
              footer={<><Button variant="outline">Cancel</Button><Button variant="filled">Apply</Button></>}
            />
          </div>
        </Card>

        <Card variant="outline" title="Pick the end" description="The days up to the pointer are outlined before the second click.">
          <CalendarRange
            {...timePicker}
            today={useCaseToday}
            startDate={open[0]}
            endDate={open[1]}
            onRangeChange={(s, e) => setOpen([s, e])}
            footer={<><Button variant="outline">Cancel</Button><Button variant="filled">Book</Button></>}
          />
        </Card>
      </div>
    );
  },
};

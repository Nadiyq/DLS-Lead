import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect } from 'storybook/test';
import {
  Archive as ArchiveIcon,
  ArrowLeft as ArrowLeftIcon,
  ArrowRight as ArrowRightIcon,
  Bold as BoldIcon,
  Calendar as CalendarIcon,
  ChevronDown as ChevronDownIcon,
  Download as DownloadIcon,
  Eye as EyeIcon,
  Italic as ItalicIcon,
  Kanban as KanbanIcon,
  Link as LinkIcon,
  List as ListIcon,
  Minus as MinusIcon,
  Underline as UnderlineIcon,
} from 'lucide-react';
import { ButtonGroup } from './ButtonGroup';
import { Button, PlusIcon } from '../Button';
import { Card } from '../card/Card';
import { Text } from '../text/Text';

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant:     { control: 'select', options: ['filled', 'outline', 'soft', 'ghost'] },
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    size:        { control: 'select', options: ['m', 's'] },
  },
  args: {
    variant: 'filled',
    orientation: 'horizontal',
    size: 'm',
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)' }}>
    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, fontFamily: 'var(--dls-font-family)', color: 'var(--dls-color-text-primary)' }}>
      {title}
    </h3>
    {children}
  </div>
);

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--dls-spacing-4)', flexWrap: 'wrap' }}>{children}</div>
);

const variants = ['filled', 'outline', 'soft', 'ghost'] as const;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    children: (
      <>
        <Button>First</Button>
        <Button>Second</Button>
        <Button>Third</Button>
      </>
    ),
  },
};

// ---------------------------------------------------------------------------
// All variants — horizontal
// ---------------------------------------------------------------------------

export const AllVariants: Story = {
  args: { children: null },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-8)' }}>
      {variants.map((variant) => (
        <Section key={variant} title={variant.charAt(0).toUpperCase() + variant.slice(1)}>
          <Row>
            <ButtonGroup variant={variant} orientation="horizontal" size="m">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
              <Button>Four</Button>
              <Button icon={<PlusIcon />} iconOnly aria-label="Add" />
            </ButtonGroup>
          </Row>
        </Section>
      ))}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Vertical orientation
// ---------------------------------------------------------------------------

export const Vertical: Story = {
  args: { children: null },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-8)' }}>
      {variants.map((variant) => (
        <Section key={variant} title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} — Vertical`}>
          <ButtonGroup variant={variant} orientation="vertical" size="m">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>
        </Section>
      ))}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Sizes: Story = {
  args: { children: null },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-8)' }}>
      <Section title="Size M">
        <ButtonGroup variant="outline" size="m">
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
      </Section>
      <Section title="Size S">
        <ButtonGroup variant="outline" size="s">
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// With icon buttons
// ---------------------------------------------------------------------------

export const WithIcons: Story = {
  args: { children: null },
  render: () => (
    <Section title="Icon-only group">
      <Row>
        <ButtonGroup variant="outline" size="m">
          <Button icon={<PlusIcon />} iconOnly aria-label="Add" />
          <Button icon={<PlusIcon />} iconOnly aria-label="Add" />
          <Button icon={<PlusIcon />} iconOnly aria-label="Add" />
        </ButtonGroup>
        <ButtonGroup variant="filled" size="m">
          <Button icon={<PlusIcon />} iconOnly aria-label="Add" />
          <Button icon={<PlusIcon />} iconOnly aria-label="Add" />
          <Button icon={<PlusIcon />} iconOnly aria-label="Add" />
        </ButtonGroup>
      </Row>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const spread = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--dls-spacing-4)' } as const;

export const UseCases: Story = {
  args: { children: null },
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card type="outline" title="Split action" description="The main action first, related options behind the arrow.">
        <div style={spread}>
          <Text title="Invoices" description="24 in December" />
          <ButtonGroup variant="outline" aria-label="Export invoices">
            <Button icon={<DownloadIcon />}>Export CSV</Button>
            <Button icon={<ChevronDownIcon />} iconOnly aria-label="More export options" />
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Switch the view" description="One choice from a few. Filled marks the view that is on.">
        <div style={spread}>
          <Text title="Website redesign" description="18 open tasks" />
          <ButtonGroup variant="outline" aria-label="View">
            <Button variant="filled" icon={<ListIcon />} aria-pressed="true">List</Button>
            <Button icon={<KanbanIcon />} aria-pressed="false">Board</Button>
            <Button icon={<CalendarIcon />} aria-pressed="false">Calendar</Button>
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Pick a time range" description="Small size next to a chart title.">
        <div style={spread}>
          <Text title="$48,250.00" description="Revenue, last 30 days" />
          <ButtonGroup variant="outline" size="s" aria-label="Time range">
            <Button aria-pressed="false">7D</Button>
            <Button variant="filled" aria-pressed="true">30D</Button>
            <Button aria-pressed="false">90D</Button>
            <Button aria-pressed="false">12M</Button>
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Step through records" description="Two icon buttons for previous and next.">
        <div style={spread}>
          <Text title="INV-1042" description="3 of 24 invoices" />
          <ButtonGroup variant="soft" aria-label="Invoice navigation">
            <Button icon={<ArrowLeftIcon />} iconOnly aria-label="Previous invoice" />
            <Button icon={<ArrowRightIcon />} iconOnly aria-label="Next invoice" />
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Format text" description="Icons alone, for actions people know by sight.">
        <ButtonGroup variant="outline" aria-label="Text formatting">
          <Button variant="filled" icon={<BoldIcon />} iconOnly aria-label="Bold" aria-pressed="true" />
          <Button icon={<ItalicIcon />} iconOnly aria-label="Italic" aria-pressed="false" />
          <Button icon={<UnderlineIcon />} iconOnly aria-label="Underline" aria-pressed="false" />
          <Button icon={<ListIcon />} iconOnly aria-label="Bulleted list" aria-pressed="false" />
          <Button icon={<LinkIcon />} iconOnly aria-label="Insert link" />
        </ButtonGroup>
      </Card>

      <Card type="outline" title="Quiet row actions" description="Ghost and small, so dense rows stay calm.">
        <div style={spread}>
          <Text title="Northwind Traders" description="INV-1042, $1,250.00" />
          <ButtonGroup variant="ghost" size="s" aria-label="Actions for INV-1042">
            <Button icon={<EyeIcon />} iconOnly aria-label="View INV-1042" />
            <Button icon={<DownloadIcon />} iconOnly aria-label="Download INV-1042" />
            <Button icon={<ArchiveIcon />} iconOnly aria-label="Archive INV-1042" />
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Zoom a map" description="Vertical, for narrow space at the edge of a canvas.">
        <div style={spread}>
          <Text title="Warehouse, Rotterdam" description="Zoom 100%" />
          <ButtonGroup variant="soft" orientation="vertical" aria-label="Map zoom">
            <Button icon={<PlusIcon />} iconOnly aria-label="Zoom in" />
            <Button icon={<MinusIcon />} iconOnly aria-label="Zoom out" />
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Long labels" description="Go vertical when the labels do not fit in one row.">
        <div style={spread}>
          <Text title="Time off request" description="Olivia Hart, 12 to 16 January" />
          <ButtonGroup variant="outline" orientation="vertical" aria-label="Answer the request">
            <Button>Approve and notify the team</Button>
            <Button>Approve without a message</Button>
            <Button>Ask for other dates</Button>
          </ButtonGroup>
        </div>
      </Card>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Focus ring is not clipped by the group, and the border adds no height
// ---------------------------------------------------------------------------

export const FocusRing: Story = {
  args: {
    variant: 'outline',
    'aria-label': 'Period',
    children: (
      <>
        <Button>Day</Button>
        <Button>Week</Button>
        <Button>Month</Button>
      </>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'Period' });
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Day' })).toHaveFocus();
    await expect(getComputedStyle(group).overflow).toBe('visible');
    await expect(group.offsetHeight).toBe(canvas.getByRole('button', { name: 'Day' }).offsetHeight);
  },
};

// ---------------------------------------------------------------------------
// Buttons follow the variant and size of the group, unless they set their own
// ---------------------------------------------------------------------------

export const ButtonsFollowGroup: Story = {
  args: {
    variant: 'soft',
    size: 's',
    'aria-label': 'Period',
    children: (
      <>
        <Button>Day</Button>
        <Button variant="filled">Week</Button>
      </>
    ),
  },
  play: async ({ canvas }) => {
    const day = canvas.getByRole('button', { name: 'Day' });
    await expect(day).toHaveAttribute('data-variant', 'soft');
    await expect(day).toHaveAttribute('data-size', 's');
    await expect(day.offsetHeight).toBe(24);
    await expect(canvas.getByRole('button', { name: 'Week' })).toHaveAttribute('data-variant', 'filled');
  },
};

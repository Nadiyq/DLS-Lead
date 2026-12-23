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
    variant: 'outline',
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
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, fontFamily: 'var(--dls-font-family)', color: 'var(--dls-color-text-primary)' }}>
      {title}
    </h3>
    {children}
  </div>
);

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>{children}</div>
);

const variants = ['filled', 'outline', 'soft', 'ghost'] as const;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    children: (
      <>
        <Button variant="ghost" intent="neutral" size="m">First</Button>
        <Button variant="ghost" intent="neutral" size="m">Second</Button>
        <Button variant="ghost" intent="neutral" size="m">Third</Button>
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {variants.map((variant) => (
        <Section key={variant} title={variant.charAt(0).toUpperCase() + variant.slice(1)}>
          <Row>
            <ButtonGroup variant={variant} orientation="horizontal" size="m">
              <Button variant={variant === 'filled' ? 'filled' : 'ghost'} intent="neutral" size="m">One</Button>
              <Button variant={variant === 'filled' ? 'filled' : 'ghost'} intent="neutral" size="m">Two</Button>
              <Button variant={variant === 'filled' ? 'filled' : 'ghost'} intent="neutral" size="m">Three</Button>
              <Button variant={variant === 'filled' ? 'filled' : 'ghost'} intent="neutral" size="m">Four</Button>
              <Button variant={variant === 'filled' ? 'filled' : 'ghost'} intent="neutral" size="m" icon={<PlusIcon />} iconOnly aria-label="Add" />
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {variants.map((variant) => (
        <Section key={variant} title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} — Vertical`}>
          <ButtonGroup variant={variant} orientation="vertical" size="m">
            <Button variant={variant === 'filled' ? 'filled' : 'ghost'} intent="neutral" size="m">One</Button>
            <Button variant={variant === 'filled' ? 'filled' : 'ghost'} intent="neutral" size="m">Two</Button>
            <Button variant={variant === 'filled' ? 'filled' : 'ghost'} intent="neutral" size="m">Three</Button>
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <Section title="Size M">
        <ButtonGroup variant="outline" size="m">
          <Button variant="ghost" intent="neutral" size="m">One</Button>
          <Button variant="ghost" intent="neutral" size="m">Two</Button>
          <Button variant="ghost" intent="neutral" size="m">Three</Button>
        </ButtonGroup>
      </Section>
      <Section title="Size S">
        <ButtonGroup variant="outline" size="s">
          <Button variant="ghost" intent="neutral" size="s">One</Button>
          <Button variant="ghost" intent="neutral" size="s">Two</Button>
          <Button variant="ghost" intent="neutral" size="s">Three</Button>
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
          <Button variant="ghost" intent="neutral" size="m" icon={<PlusIcon />} iconOnly aria-label="Add" />
          <Button variant="ghost" intent="neutral" size="m" icon={<PlusIcon />} iconOnly aria-label="Add" />
          <Button variant="ghost" intent="neutral" size="m" icon={<PlusIcon />} iconOnly aria-label="Add" />
        </ButtonGroup>
        <ButtonGroup variant="filled" size="m">
          <Button variant="filled" intent="neutral" size="m" icon={<PlusIcon />} iconOnly aria-label="Add" />
          <Button variant="filled" intent="neutral" size="m" icon={<PlusIcon />} iconOnly aria-label="Add" />
          <Button variant="filled" intent="neutral" size="m" icon={<PlusIcon />} iconOnly aria-label="Add" />
        </ButtonGroup>
      </Row>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const spread = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 } as const;

export const UseCases: Story = {
  args: { children: null },
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 24 }}>
      <Card type="outline" title="Split action" description="The main action first, related options behind the arrow.">
        <div style={spread}>
          <Text title="Invoices" description="24 in December" />
          <ButtonGroup aria-label="Export invoices">
            <Button variant="ghost" icon={<DownloadIcon />}>Export CSV</Button>
            <Button variant="ghost" icon={<ChevronDownIcon />} iconOnly aria-label="More export options" />
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Switch the view" description="One choice from a few. Filled marks the view that is on.">
        <div style={spread}>
          <Text title="Website redesign" description="18 open tasks" />
          <ButtonGroup aria-label="View">
            <Button icon={<ListIcon />} aria-pressed="true">List</Button>
            <Button variant="ghost" icon={<KanbanIcon />} aria-pressed="false">Board</Button>
            <Button variant="ghost" icon={<CalendarIcon />} aria-pressed="false">Calendar</Button>
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Pick a time range" description="Small size next to a chart title.">
        <div style={spread}>
          <Text title="$48,250.00" description="Revenue, last 30 days" />
          <ButtonGroup size="s" aria-label="Time range">
            <Button variant="ghost" size="s" aria-pressed="false">7D</Button>
            <Button size="s" aria-pressed="true">30D</Button>
            <Button variant="ghost" size="s" aria-pressed="false">90D</Button>
            <Button variant="ghost" size="s" aria-pressed="false">12M</Button>
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Step through records" description="Two icon buttons for previous and next.">
        <div style={spread}>
          <Text title="INV-1042" description="3 of 24 invoices" />
          <ButtonGroup variant="soft" aria-label="Invoice navigation">
            <Button variant="ghost" icon={<ArrowLeftIcon />} iconOnly aria-label="Previous invoice" />
            <Button variant="ghost" icon={<ArrowRightIcon />} iconOnly aria-label="Next invoice" />
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Format text" description="Icons alone, for actions people know by sight.">
        <ButtonGroup aria-label="Text formatting">
          <Button icon={<BoldIcon />} iconOnly aria-label="Bold" aria-pressed="true" />
          <Button variant="ghost" icon={<ItalicIcon />} iconOnly aria-label="Italic" aria-pressed="false" />
          <Button variant="ghost" icon={<UnderlineIcon />} iconOnly aria-label="Underline" aria-pressed="false" />
          <Button variant="ghost" icon={<ListIcon />} iconOnly aria-label="Bulleted list" aria-pressed="false" />
          <Button variant="ghost" icon={<LinkIcon />} iconOnly aria-label="Insert link" />
        </ButtonGroup>
      </Card>

      <Card type="outline" title="Quiet row actions" description="Ghost and small, so dense rows stay calm.">
        <div style={spread}>
          <Text title="Northwind Traders" description="INV-1042, $1,250.00" />
          <ButtonGroup variant="ghost" size="s" aria-label="Actions for INV-1042">
            <Button variant="ghost" size="s" icon={<EyeIcon />} iconOnly aria-label="View INV-1042" />
            <Button variant="ghost" size="s" icon={<DownloadIcon />} iconOnly aria-label="Download INV-1042" />
            <Button variant="ghost" size="s" icon={<ArchiveIcon />} iconOnly aria-label="Archive INV-1042" />
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Zoom a map" description="Vertical, for narrow space at the edge of a canvas.">
        <div style={spread}>
          <Text title="Warehouse, Rotterdam" description="Zoom 100%" />
          <ButtonGroup variant="soft" orientation="vertical" aria-label="Map zoom">
            <Button variant="ghost" icon={<PlusIcon />} iconOnly aria-label="Zoom in" />
            <Button variant="ghost" icon={<MinusIcon />} iconOnly aria-label="Zoom out" />
          </ButtonGroup>
        </div>
      </Card>

      <Card type="outline" title="Long labels" description="Go vertical when the labels do not fit in one row.">
        <div style={spread}>
          <Text title="Time off request" description="Olivia Hart, 12 to 16 January" />
          <ButtonGroup orientation="vertical" aria-label="Answer the request">
            <Button variant="ghost">Approve and notify the team</Button>
            <Button variant="ghost">Approve without a message</Button>
            <Button variant="ghost">Ask for other dates</Button>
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
    'aria-label': 'Period',
    children: (
      <>
        <Button variant="ghost">Day</Button>
        <Button variant="ghost">Week</Button>
        <Button variant="ghost">Month</Button>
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

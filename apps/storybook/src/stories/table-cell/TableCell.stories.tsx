import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Check as CheckIcon, User as UserIcon, Pencil as PencilIcon, Copy as CopyIcon, Trash2 as TrashIcon, MoreHorizontal as MoreHorizontalIcon, Plus as PlusIcon } from 'lucide-react';
import { TableCell } from './TableCell';
import { TableHeaderCell } from '../table-header-cell/TableHeaderCell';
import { Checkbox } from '../checkbox/Checkbox';
import { Button } from '../Button';
import { Badge } from '../Badge';
import { Avatar } from '../Avatar';
import { AvatarStack } from '../AvatarStack';
import { SummaryItem } from '../summary-item/SummaryItem';
import { mastercardLogo } from '../assets/brand-logos';
import { SAMPLE_USERS } from '../internal';
import '../table/table.css';
import { TableContext } from '../_helpers/TableContext';

const meta = {
  title: 'Components/TableCell',
  component: TableCell,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 240 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TableCell>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600, fontFamily: 'var(--dls-font-family)', color: 'var(--dls-color-text-primary)' }}>
      {title}
    </h3>
    <TableContext gap={4}>{children}</TableContext>
  </div>
);

const primarySampleUser = SAMPLE_USERS[0];
const secondarySampleUser = SAMPLE_USERS[2];

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  render: (args) => (
    <TableContext>
      <TableCell {...args} />
    </TableContext>
  ),
  args: {
    type: 'text',
    align: 'left',
    padding: true,
    text: 'Item text',
  },
};

// ---------------------------------------------------------------------------
// Text cell — all sub-types
// ---------------------------------------------------------------------------

export const TextCell: Story = {
  args: { text: 'Item text' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 300 }}>
      <Section title="Plain text">
        <TableCell type="text" text="Item text" />
      </Section>
      <Section title="With checkbox">
        <TableCell type="text" text="Item text" slotLeft={<Checkbox aria-label="Select row" />} />
      </Section>
      <Section title="With icon">
        <TableCell type="text" text="Item text" icon={<CheckIcon />} />
      </Section>
      <Section title="With left + right slots">
        <TableCell type="text" text="Item text" slotLeft={<CheckIcon />} slotRight={<CheckIcon />} />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Two-line cell — with optional slotLeft (avatar/checkbox/icon)
// ---------------------------------------------------------------------------

export const TwoLineCell: Story = {
  args: { text: 'Item text' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 320 }}>
      <Section title="Plain (no slot) — alignments">
        <TableCell type="two-line" text="Primary text" secondaryText="Secondary text" align="left" />
        <TableCell type="two-line" text="Primary text" secondaryText="Secondary text" align="center" />
        <TableCell type="two-line" text="Primary text" secondaryText="Secondary text" align="right" />
      </Section>
      <Section title="With avatar (slotLeft)">
        <TableCell
          type="two-line"
          text={primarySampleUser.name}
          secondaryText={primarySampleUser.email}
          slotLeft={<Avatar size="32" circle initials={primarySampleUser.initials} />}
          align="left"
        />
        <TableCell
          type="two-line"
          text={secondarySampleUser.name}
          secondaryText={secondarySampleUser.email}
          slotLeft={<Avatar size="32" circle src={secondarySampleUser.src} initials={secondarySampleUser.initials} />}
          align="left"
        />
      </Section>
      <Section title="With checkbox (slotLeft)">
        <TableCell
          type="two-line"
          text="Item text"
          secondaryText="Secondary text"
          slotLeft={<Checkbox aria-label="Select row" />}
          align="left"
        />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Alignment
// ---------------------------------------------------------------------------

export const Alignment: Story = {
  args: { text: 'Item text' },
  render: () => (
    <TableContext width={300}>
      <TableCell type="text" text="Left aligned" align="left" />
      <TableCell type="text" text="Center aligned" align="center" />
      <TableCell type="text" text="Right aligned" align="right" />
    </TableContext>
  ),
};

// ---------------------------------------------------------------------------
// Padding variants
// ---------------------------------------------------------------------------

export const PaddingVariants: Story = {
  args: { text: 'Item text' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 300 }}>
      <Section title="With padding (default)">
        <div style={{ background: 'var(--dls-color-surface-muted)' }}>
          <TableCell type="text" text="With horizontal padding" padding />
        </div>
      </Section>
      <Section title="Without horizontal padding">
        <div style={{ background: 'var(--dls-color-surface-muted)' }}>
          <TableCell type="text" text="No horizontal padding" padding={false} />
        </div>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Badge cell
// ---------------------------------------------------------------------------

export const BadgeCell: Story = {
  args: { text: 'Item text' },
  render: () => (
    <TableContext width={300}>
      <TableCell type="badge" align="left">
        <Badge variant="outline" intent="neutral" size="m">Badge</Badge>
      </TableCell>
      <TableCell type="badge" align="center">
        <Badge variant="outline" intent="neutral" size="m">Badge</Badge>
      </TableCell>
      <TableCell type="badge" align="right">
        <Badge variant="outline" intent="neutral" size="m">Badge</Badge>
      </TableCell>
    </TableContext>
  ),
};

// ---------------------------------------------------------------------------
// Button cell
// ---------------------------------------------------------------------------

export const ButtonCell: Story = {
  args: { text: 'Item text' },
  render: () => (
    <TableContext width={300}>
      <TableCell type="button" align="left">
        <Button variant="link" intent="info" size="m" icon={<PlusIcon />}>Button</Button>
      </TableCell>
      <TableCell type="button" align="center">
        <Button variant="link" intent="info" size="m" icon={<PlusIcon />}>Button</Button>
      </TableCell>
      <TableCell type="button" align="right">
        <Button variant="link" intent="info" size="m" icon={<PlusIcon />}>Button</Button>
      </TableCell>
    </TableContext>
  ),
};

// ---------------------------------------------------------------------------
// Actions cell
// ---------------------------------------------------------------------------

export const ActionsCell: Story = {
  args: { text: 'Item text' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 300 }}>
      <Section title="Inline icon actions">
        <TableCell type="actions" align="left">
          <Button variant="ghost" intent="neutral" size="s" icon={<UserIcon />} iconOnly aria-label="View user" />
          <Button variant="ghost" intent="neutral" size="s" icon={<PencilIcon />} iconOnly aria-label="Edit" />
          <Button variant="ghost" intent="neutral" size="s" icon={<CopyIcon />} iconOnly aria-label="Copy" />
          <Button variant="ghost" intent="neutral" size="s" icon={<TrashIcon />} iconOnly aria-label="Delete" />
        </TableCell>
      </Section>
      <Section title="More menu">
        <TableCell type="actions" align="left">
          <Button variant="ghost" intent="neutral" size="s" icon={<MoreHorizontalIcon />} iconOnly aria-label="More actions" />
        </TableCell>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Users stacked cell
// ---------------------------------------------------------------------------

export const UsersStackedCell: Story = {
  args: { text: 'Item text' },
  render: () => (
    <TableContext width={300}>
      <TableCell type="users-stacked" align="left">
        <AvatarStack size="24" max={2} total={SAMPLE_USERS.length}>
          {SAMPLE_USERS.map((u) => (
            <Avatar key={u.id} src={u.src} initials={u.initials} alt={u.name} />
          ))}
        </AvatarStack>
      </TableCell>
      <TableCell type="users-stacked" align="center">
        <AvatarStack size="24" max={2} total={SAMPLE_USERS.length}>
          {SAMPLE_USERS.map((u) => (
            <Avatar key={u.id} src={u.src} initials={u.initials} alt={u.name} />
          ))}
        </AvatarStack>
      </TableCell>
      <TableCell type="users-stacked" align="right">
        <AvatarStack size="24" max={2} total={SAMPLE_USERS.length}>
          {SAMPLE_USERS.map((u) => (
            <Avatar key={u.id} src={u.src} initials={u.initials} alt={u.name} />
          ))}
        </AvatarStack>
      </TableCell>
    </TableContext>
  ),
};

// ---------------------------------------------------------------------------
// Credit card cell — brand mark + masked digits
// Brand logo is a story-only composition (two overlapping circles), not a DLS icon.
// ---------------------------------------------------------------------------

const MastercardMark = () => (
  <img
    src={mastercardLogo}
    alt="Mastercard"
    width={32}
    height={20}
    style={{ display: 'inline-block', flexShrink: 0 }}
  />
);

const CardDigits = ({ last4 }: { last4: string }) => (
  <span style={{
    fontFamily: 'var(--dls-font-family)',
    fontSize: 'var(--dls-text-m-font-size)',
    lineHeight: 'var(--dls-text-m-line-height)',
    color: 'var(--dls-color-text-primary)',
    letterSpacing: '0.05em',
  }}>
    •••• {last4}
  </span>
);

export const CreditCardCell: Story = {
  args: { text: 'Item text' },
  render: () => (
    <TableContext width={300}>
      <TableCell type="credit-card" align="left">
        <MastercardMark />
        <CardDigits last4="1234" />
      </TableCell>
      <TableCell type="credit-card" align="center">
        <MastercardMark />
        <CardDigits last4="1234" />
      </TableCell>
      <TableCell type="credit-card" align="right">
        <MastercardMark />
        <CardDigits last4="1234" />
      </TableCell>
    </TableContext>
  ),
};

// ---------------------------------------------------------------------------
// Trend cell — uses SummaryItem onlyTrend mode
// ---------------------------------------------------------------------------

export const TrendCell: Story = {
  args: { text: 'Item text' },
  render: () => (
    <TableContext width={300}>
      <TableCell type="trend" align="left"><SummaryItem onlyTrend trendValue="5%" type="positive" /></TableCell>
      <TableCell type="trend" align="center"><SummaryItem onlyTrend trendValue="5%" type="positive" /></TableCell>
      <TableCell type="trend" align="right"><SummaryItem onlyTrend trendValue="5%" type="positive" /></TableCell>
      <TableCell type="trend" align="left"><SummaryItem onlyTrend trendValue="2.4%" type="negative" /></TableCell>
      <TableCell type="trend" align="right"><SummaryItem onlyTrend trendValue="2.4%" type="negative" /></TableCell>
    </TableContext>
  ),
};

// ---------------------------------------------------------------------------
// Slot cell (generic content)
// ---------------------------------------------------------------------------

export const SlotCell: Story = {
  args: { text: 'Item text' },
  render: () => (
    <TableContext width={300}>
      <TableCell type="slot" align="center">
        <Checkbox aria-label="Select row" />
      </TableCell>
      <TableCell type="slot" align="center">
        <Checkbox aria-label="Select row" />
      </TableCell>
    </TableContext>
  ),
};

// ---------------------------------------------------------------------------
// Full table row example
// ---------------------------------------------------------------------------

export const TableRowExample: Story = {
  args: { text: 'Item text' },
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ width: 720 }}>
      <div
        className="dls-table__columns"
        data-layout="rows"
        role="table"
        aria-label="Example rows"
        style={{ '--dls-table-columns': '40px 2fr 1fr 1fr 120px' } as React.CSSProperties}
      >
        <div className="dls-table__row" role="row">
          <TableHeaderCell type="control" aria-label="Select">
            <Checkbox aria-label="Select all rows" />
          </TableHeaderCell>
          <TableHeaderCell text="User" sortable />
          <TableHeaderCell text="Status" align="center" sortable />
          <TableHeaderCell text="Amount" align="right" sortable />
          <TableHeaderCell type="empty" />
        </div>

        <div className="dls-table__row" role="row">
          <TableCell type="slot" align="center"><Checkbox aria-label={`Select ${primarySampleUser.name}`} /></TableCell>
          <TableCell type="two-line" text={primarySampleUser.name} secondaryText={primarySampleUser.email} />
          <TableCell type="badge" align="center">
            <Badge variant="soft" intent="success" size="m">Active</Badge>
          </TableCell>
          <TableCell type="text" text="$12,500" align="right" />
          <TableCell type="actions" align="right">
            <Button variant="outline" intent="neutral" size="s">Edit</Button>
          </TableCell>
        </div>

        <div className="dls-table__row" role="row">
          <TableCell type="slot" align="center"><Checkbox aria-label={`Select ${secondarySampleUser.name}`} /></TableCell>
          <TableCell type="two-line" text={secondarySampleUser.name} secondaryText={secondarySampleUser.email} />
          <TableCell type="badge" align="center">
            <Badge variant="soft" intent="warning" size="m">Pending</Badge>
          </TableCell>
          <TableCell type="text" text="$8,200" align="right" />
          <TableCell type="actions" align="right">
            <Button variant="outline" intent="neutral" size="s">Edit</Button>
          </TableCell>
        </div>
      </div>
    </div>
  ),
};

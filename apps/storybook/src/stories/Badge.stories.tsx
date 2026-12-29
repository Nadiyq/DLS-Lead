import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Bell as BellIcon,
  Check,
  CircleCheck as CircleCheckIcon,
  Clock as ClockIcon,
  X,
} from 'lucide-react';
import React from 'react';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { BadgeCounter } from './badge/counter/BadgeCounter';
import { BadgeNotification } from './badge/notification/BadgeNotification';
import { Button } from './Button';
import { Card } from './card/Card';
import { Tabs } from './tabs/Tabs';
import { Text } from './text/Text';
import { Section } from './_helpers/StoryLayout';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['outline', 'soft', 'filled', 'ghost'] },
    intent:  { control: 'select', options: ['neutral', 'primary', 'info', 'success', 'warning', 'danger'] },
    size:    { control: 'select', options: ['m', 's', 'xs'] },
    dot:     { control: 'boolean' },
  },
  args: {
    variant: 'outline',
    intent: 'neutral',
    size: 'm',
    dot: true,
    children: 'Badge',
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/* Local Row — Badge stories use a label-less horizontal wrap (different from
   the shared `Row` helper which always has a label column). */
const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--dls-spacing-3)', flexWrap: 'wrap' }}>{children}</div>
);

const intents = ['neutral', 'primary', 'info', 'success', 'warning', 'danger'] as const;
const variants = ['outline', 'soft', 'filled', 'ghost'] as const;
const sizes = ['m', 's', 'xs'] as const;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {};

// ---------------------------------------------------------------------------
// All variants × intents
// ---------------------------------------------------------------------------

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-8)' }}>
      {variants.map((variant) => (
        <Section key={variant} title={variant.charAt(0).toUpperCase() + variant.slice(1)}>
          {sizes.map((size) => (
            <Row key={size}>
              {intents.map((intent) => (
                <Badge key={intent} variant={variant} intent={intent} size={size}>
                  Badge
                </Badge>
              ))}
            </Row>
          ))}
        </Section>
      ))}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Sizes: Story = {
  render: () => (
    <Section layout="flat" title="Sizes">
      <Row>
        {sizes.map((size) => (
          <Badge key={size} size={size} variant="outline" intent="info">
            {size.toUpperCase()}
          </Badge>
        ))}
      </Row>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Icon slots
// ---------------------------------------------------------------------------

export const WithIcons: Story = {
  render: () => (
    <Section layout="flat" title="Icon slots">
      <Row>
        <Badge variant="soft" intent="success" size="m" iconStart={<Check />}>
          Approved
        </Badge>
        <Badge variant="outline" intent="danger" size="s" iconEnd={<X />}>
          Rejected
        </Badge>
        <Badge variant="ghost" intent="info" size="xs" iconStart={<Check />}>
          Synced
        </Badge>
      </Row>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Table status without dot
// ---------------------------------------------------------------------------

export const TableStatus: Story = {
  render: () => (
    <Section layout="flat" title="Table status without dot">
      <table style={{ borderCollapse: 'collapse', minWidth: 280 }}>
        <thead>
          <tr>
            <th style={{ padding: 'var(--dls-spacing-2)', textAlign: 'left' }}>Customer</th>
            <th style={{ padding: 'var(--dls-spacing-2)', textAlign: 'left' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Acme Inc.', 'Active', 'success'],
            ['Northwind', 'Pending', 'warning'],
            ['Globex', 'Blocked', 'danger'],
          ].map(([customer, status, intent]) => (
            <tr key={customer}>
              <td style={{ padding: 'var(--dls-spacing-2)' }}>{customer}</td>
              <td style={{ padding: 'var(--dls-spacing-2)' }}>
                <Badge variant="ghost" intent={intent as 'success' | 'warning' | 'danger'} size="s" dot={false}>
                  {status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const spread = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--dls-spacing-4)' } as const;
const overlay = { position: 'relative', display: 'inline-flex' } as const;

const Entry = ({ title, description, children }: { title: string; description: string; children: React.ReactNode }) => (
  <div style={spread}>
    <Text title={title} description={description} />
    {children}
  </div>
);

/** Rows that share one badge column, so every badge starts on the same left edge. */
const BadgeRows = ({ rows }: { rows: { title?: string; description: string; badge: React.ReactNode }[] }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(var(--dls-spacing-20), max-content)', alignItems: 'center', gap: 'var(--dls-spacing-3) var(--dls-spacing-4)' }}>
    {rows.map(({ title, description, badge }) => (
      <React.Fragment key={title ?? description}>
        <Text title={title} description={description} />
        <div>{badge}</div>
      </React.Fragment>
    ))}
  </div>
);

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="Status in a table" description="Soft, one word, the same size in every row.">
        <BadgeRows
          rows={[
            { title: 'INV-1042', description: 'Northwind Traders, $1,250.00', badge: <Badge variant="soft" intent="success">Paid</Badge> },
            { title: 'INV-1043', description: 'Lakeside Studio, $480.00', badge: <Badge variant="soft" intent="warning">Pending</Badge> },
            { title: 'INV-1044', description: 'Harbor Foods, $2,310.00', badge: <Badge variant="soft" intent="danger">Overdue</Badge> },
          ]}
        />
      </Card>

      <Card variant="outline" title="Quiet status" description="Ghost with a dot when many statuses sit together.">
        <BadgeRows
          rows={[
            { title: 'Public API', description: 'Updated 2 minutes ago', badge: <Badge variant="ghost" intent="success">Operational</Badge> },
            { title: 'Webhooks', description: 'Updated 5 minutes ago', badge: <Badge variant="ghost" intent="warning">Delayed</Badge> },
            { title: 'File exports', description: 'Updated 1 minute ago', badge: <Badge variant="ghost" intent="danger">Down</Badge> },
          ]}
        />
      </Card>

      <Card variant="outline" title="Menu counts" description="Soft for totals, filled for what needs attention.">
        <BadgeRows
          rows={[
            { description: 'Inbox', badge: <BadgeCounter variant="soft" intent="info" value={12} /> },
            { description: 'Drafts', badge: <BadgeCounter variant="soft" value={3} /> },
            { description: 'Failed payments', badge: <BadgeCounter intent="danger" value={128} /> },
          ]}
        />
      </Card>

      <Card variant="outline" title="Plan or category" description="Neutral outline for a label that is not a status.">
        <Entry title="Northwind Traders" description="12 members"><Badge>Pro plan</Badge></Entry>
      </Card>

      <Card variant="outline" title="The one status that matters" description="Filled with an icon, once per screen.">
        <Entry title="Deployment 318" description="Main branch, 2 minutes ago">
          <Badge variant="filled" intent="success" iconStart={<CircleCheckIcon />}>Passed</Badge>
        </Entry>
      </Card>

      <Card variant="outline" title="Long label" description="Stays on one line, so keep it to a few words.">
        <Entry title="Contract renewal" description="Harbor Foods">
          <Badge intent="warning" iconStart={<ClockIcon />}>Waiting for legal approval</Badge>
        </Entry>
      </Card>

      <Card variant="outline" title="Tab counts" description="A quiet number after the tab label.">
        <div style={{ display: 'flex' }}>
          <Tabs
            value="all"
            items={[
              { value: 'all', label: 'All', slotContent: <BadgeCounter variant="soft" value={24} /> },
              { value: 'open', label: 'Open', slotContent: <BadgeCounter variant="soft" value={8} /> },
              { value: 'overdue', label: 'Overdue', slotContent: <BadgeCounter variant="soft" intent="danger" value={3} /> },
            ]}
          />
        </div>
      </Card>

      <Card variant="outline" title="Something new" description="The dot alone when the number does not matter.">
        <Entry title="Notifications" description="New activity since yesterday">
          <span style={overlay}>
            <Button variant="ghost" icon={<BellIcon />} iconOnly aria-label="Notifications, new activity" />
            <BadgeNotification style={{ position: 'absolute', top: 4, right: 4, pointerEvents: 'none' }} />
          </span>
        </Entry>
      </Card>

      <Card variant="outline" title="Unread count" description="A number on an avatar or icon.">
        <Entry title="Olivia Hart" description="Sent you 3 messages">
          <span style={overlay}>
            <Avatar size="40" circle initials="OH" />
            <BadgeNotification size="s" value={3} style={{ position: 'absolute', top: -4, right: -4 }} />
          </span>
        </Entry>
      </Card>

      <Card variant="outline" title="Product news" description="Primary for what you want people to notice.">
        <BadgeRows
          rows={[
            { title: 'Shared reports', description: 'Added this week', badge: <Badge variant="soft" intent="primary">New</Badge> },
            { title: 'Invoice reminders', description: 'Tell us what you think', badge: <Badge variant="soft" intent="primary">Beta</Badge> },
          ]}
        />
      </Card>

      <Card variant="outline" title="Your plan" description="Primary outline marks the one that is yours.">
        <Entry title="Team plan" description="Up to 25 members"><Badge intent="primary">Current</Badge></Entry>
      </Card>

      <Card variant="outline" title="Your work" description="Soft primary for counts that belong to the person.">
        <BadgeRows
          rows={[
            { description: 'Assigned to me', badge: <BadgeCounter variant="soft" intent="primary" value={4} /> },
            { description: 'Mentions', badge: <BadgeCounter variant="soft" intent="primary" value={12} /> },
          ]}
        />
      </Card>
    </div>
  ),
};

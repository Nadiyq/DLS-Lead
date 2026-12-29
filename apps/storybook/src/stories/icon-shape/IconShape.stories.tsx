import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import {
  Bell as BellIcon,
  Calendar as CalendarIcon,
  Check as CheckIcon,
  Clock as ClockIcon,
  CreditCard as CreditCardIcon,
  Download as DownloadIcon,
  File as FileIcon,
  FileText as FileTextIcon,
  Inbox as InboxIcon,
  Info as InfoIcon,
  ShieldCheck as ShieldCheckIcon,
  Sparkles as SparklesIcon,
  Star as StarIcon,
  TriangleAlert as AlertIcon,
  Users as UsersIcon,
  X as XIcon,
  Zap as ZapIcon,
} from 'lucide-react';
import { Button } from '../Button';
import { Card } from '../card/Card';
import { EmptyState } from '../empty-state/EmptyState';
import { Text } from '../text/Text';
import { IconShape } from './IconShape';

const meta = {
  title: 'Components/IconShape',
  component: IconShape,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof IconShape>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-3)' }}>
    <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600, fontFamily: 'var(--dls-font-family)', color: 'var(--dls-color-text-primary)' }}>
      {title}
    </h3>
    {children}
  </div>
);

const intents = ['primary', 'success', 'warning', 'danger', 'info', 'neutral'] as const;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    intent: 'primary',
    size: 'm',
    children: <StarIcon />,
  },
};

// ---------------------------------------------------------------------------
// All intents
// ---------------------------------------------------------------------------

export const AllIntents: Story = {
  args: {
    children: <StarIcon />,
  },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dls-spacing-3)', alignItems: 'center' }}>
      {intents.map(intent => (
        <IconShape key={intent} intent={intent} size="m">
          <StarIcon />
        </IconShape>
      ))}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// All sizes
// ---------------------------------------------------------------------------

export const AllSizes: Story = {
  args: {
    children: <StarIcon />,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="M (40px)">
        <div style={{ display: 'flex', gap: 'var(--dls-spacing-3)' }}>
          {intents.map(intent => (
            <IconShape key={intent} intent={intent} size="m">
              <StarIcon />
            </IconShape>
          ))}
        </div>
      </Section>
      <Section title="S (32px)">
        <div style={{ display: 'flex', gap: 'var(--dls-spacing-3)' }}>
          {intents.map(intent => (
            <IconShape key={intent} intent={intent} size="s">
              <StarIcon />
            </IconShape>
          ))}
        </div>
      </Section>
      <Section title="XS (24px)">
        <div style={{ display: 'flex', gap: 'var(--dls-spacing-3)' }}>
          {intents.map(intent => (
            <IconShape key={intent} intent={intent} size="xs">
              <StarIcon />
            </IconShape>
          ))}
        </div>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Semantic usage
// ---------------------------------------------------------------------------

export const SemanticUsage: Story = {
  args: {
    children: <StarIcon />,
  },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dls-spacing-4)', alignItems: 'center' }}>
      <IconShape intent="success" size="m"><CheckIcon /></IconShape>
      <IconShape intent="warning" size="m"><AlertIcon /></IconShape>
      <IconShape intent="danger" size="m"><AlertIcon /></IconShape>
      <IconShape intent="info" size="m"><InfoIcon /></IconShape>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Use cases, the same as the playground on the Icons page in Figma
// ---------------------------------------------------------------------------

const row = (gap: string, alignItems = 'center'): React.CSSProperties => ({
  display: 'flex',
  alignItems,
  gap: `var(--dls-spacing-${gap})`,
});

const stack: React.CSSProperties = { display: 'grid', gap: 'var(--dls-spacing-4)' };

const MEANINGS = [
  { intent: 'primary', Icon: SparklesIcon, label: 'New' },
  { intent: 'success', Icon: CheckIcon, label: 'Paid' },
  { intent: 'warning', Icon: ClockIcon, label: 'Due soon' },
  { intent: 'danger', Icon: XIcon, label: 'Failed' },
  { intent: 'info', Icon: InfoIcon, label: 'Good to know' },
  { intent: 'neutral', Icon: FileIcon, label: 'Draft' },
] as const;

const HIGHLIGHTS = [
  { Icon: UsersIcon, title: 'Shared workspaces', description: 'Invite the whole team, no extra seats' },
  { Icon: ShieldCheckIcon, title: 'Audit log', description: 'See who changed what, and when' },
  { Icon: ZapIcon, title: 'Automations', description: 'Send reminders before an invoice is due' },
];

const EVENTS = [
  { intent: 'success', Icon: CheckIcon, event: 'Invoice 1042 paid', time: 'Today, 09:24' },
  { intent: 'danger', Icon: XIcon, event: 'Payment by Birch Studio failed', time: 'Today, 08:10' },
  { intent: 'primary', Icon: SparklesIcon, event: 'Plan changed to Pro', time: 'Yesterday, 17:45' },
  { intent: 'info', Icon: DownloadIcon, event: 'Export is ready', time: 'Yesterday, 11:02' },
] as const;

const TASKS = [
  {
    intent: 'danger',
    Icon: CreditCardIcon,
    title: 'Payment was declined',
    description: 'Harbor Foods, invoice 1038. Ask for another card or send a bank transfer link, the invoice is due on 4 January.',
  },
  { intent: 'warning', Icon: CalendarIcon, title: 'Trial ends in 3 days', description: 'Choose a plan to keep your data' },
  { intent: 'info', Icon: FileTextIcon, title: 'Contract waits for a signature', description: 'Sent to Northwind Trading on 22 December' },
] as const;

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  args: {
    children: <StarIcon />,
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="One color per meaning" description="Pick the intent by what the message means.">
        <div style={{ ...stack, gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {MEANINGS.map(({ intent, Icon, label }) => (
            <div key={intent} style={row('2')}>
              <IconShape intent={intent} size="s"><Icon aria-hidden="true" /></IconShape>
              <Text description={label} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="Three shape sizes" description="Medium for messages, small for lists, extra small for dense rows.">
        <div style={row('6')}>
          {([['m', 'm, 40px'], ['s', 's, 32px'], ['xs', 'xs, 24px']] as const).map(([size, label]) => (
            <div key={size} style={row('2')}>
              <IconShape intent="primary" size={size}><BellIcon aria-hidden="true" /></IconShape>
              <Text description={label} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="Product highlights" description="One color for all, because no item is more urgent.">
        <div style={stack}>
          {HIGHLIGHTS.map(({ Icon, title, description }) => (
            <div key={title} style={row('4')}>
              <IconShape intent="primary"><Icon aria-hidden="true" /></IconShape>
              <Text title={title} description={description} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="Account activity" description="Extra small, one line per event.">
        <div style={stack}>
          {EVENTS.map(({ intent, Icon, event, time }) => (
            <div key={event} style={{ ...row('3'), display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr) 128px' }}>
              <IconShape intent={intent} size="xs"><Icon aria-hidden="true" /></IconShape>
              <Text description={event} />
              <Text size="s" description={time} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="What needs you" description="Small, with a title and a line or two of detail.">
        <div style={stack}>
          {TASKS.map(({ intent, Icon, title, description }) => (
            <div key={title} style={row('4', 'flex-start')}>
              <IconShape intent={intent} size="s"><Icon aria-hidden="true" /></IconShape>
              <Text title={title} description={description} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="Nothing here yet" description="Above the text of an empty state.">
        <EmptyState
          media={<IconShape intent="info"><InboxIcon aria-hidden="true" /></IconShape>}
          title="No invoices yet"
          description="Create one or import them"
        >
          <div style={row('2')}>
            <Button variant="outline" intent="neutral" size="m">Import</Button>
            <Button variant="filled" intent="neutral" size="m">Create</Button>
          </div>
        </EmptyState>
      </Card>
    </div>
  ),
};

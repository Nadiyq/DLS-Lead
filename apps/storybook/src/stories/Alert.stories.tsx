import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect } from 'storybook/test';
import { Alert, InfoIcon, CheckCircleIcon, AlertTriangleIcon, XCircleIcon } from './Alert';
import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './card/Card';
import { ProgressBar } from './progress-bar/ProgressBar';
import type { AlertIntent } from './Alert';
import { Section, Row } from './_helpers/StoryLayout';

const INTENTS: AlertIntent[] = ['neutral', 'primary', 'info', 'success', 'warning', 'danger'];

const INTENT_ICONS: Record<AlertIntent, React.ReactNode> = {
  neutral: <InfoIcon />,
  primary: <InfoIcon />,
  info: <InfoIcon />,
  success: <CheckCircleIcon />,
  warning: <AlertTriangleIcon />,
  danger: <XCircleIcon />,
};

const meta = {
  title: 'Components/Alert',
  component: Alert,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    intent: {
      control: 'select',
      options: INTENTS,
    },
    size: {
      control: 'inline-radio',
      options: ['m', 's'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
  },
  args: {
    intent: 'neutral',
    size: 'm',
    title: 'Alert title',
    description: 'This is alert description',
    icon: <InfoIcon />,
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------


// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    icon: <InfoIcon />,
    title: 'Alert title',
    description: 'This is alert description',
    primaryAction: <Button intent="neutral">Button</Button>,
  },
};

// ---------------------------------------------------------------------------
// All intents — Size M
// ---------------------------------------------------------------------------

export const AllIntents: Story = {
  render: () => (
    <Section title="All Intents (Size M)">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent} align="start">
          <Alert
            intent={intent}
            size="m"
            icon={INTENT_ICONS[intent]}
            title="Alert title"
            description="This is alert description"
            primaryAction={<Button intent={intent}>Button</Button>}
          />
        </Row>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// All intents — Size S
// ---------------------------------------------------------------------------

export const AllIntentsSmall: Story = {
  render: () => (
    <Section title="All Intents (Size S)">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent} align="start">
          <Alert
            intent={intent}
            size="s"
            icon={INTENT_ICONS[intent]}
            title="Alert title"
            description="This is alert description"
            primaryAction={<Button intent={intent}>Button</Button>}
          />
        </Row>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Without icon
// ---------------------------------------------------------------------------

export const WithoutIcon: Story = {
  render: () => (
    <Section title="Without Icon">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent} align="start">
          <Alert
            intent={intent}
            size="m"
            title="Alert title"
            description="This is alert description"
          />
        </Row>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Without title
// ---------------------------------------------------------------------------

export const WithoutTitle: Story = {
  render: () => (
    <Section title="Without Title">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent} align="start">
          <Alert
            intent={intent}
            size="m"
            icon={INTENT_ICONS[intent]}
            description="This is alert description"
          />
        </Row>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Without description
// ---------------------------------------------------------------------------

export const WithoutDescription: Story = {
  render: () => (
    <Section title="Without Description">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent} align="start">
          <Alert
            intent={intent}
            size="m"
            icon={INTENT_ICONS[intent]}
            title="Alert title"
          />
        </Row>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// With action button
// ---------------------------------------------------------------------------

export const WithAction: Story = {
  render: () => (
    <Section title="With Action Button">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent} align="start">
          <Alert
            intent={intent}
            size="m"
            icon={INTENT_ICONS[intent]}
            title="Alert title"
            description="This is alert description"
            primaryAction={<Button intent={intent}>Button</Button>}
          />
        </Row>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Announcements: warning and danger interrupt, the rest wait
// ---------------------------------------------------------------------------

export const Announcements: Story = {
  render: () => (
    <Section title="Announcements">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent} align="start">
          <Alert intent={intent} icon={INTENT_ICONS[intent]} title="Alert title" />
        </Row>
      ))}
    </Section>
  ),
  play: async ({ canvas }) => {
    const intents = (role: string) => canvas.getAllByRole(role).map((el) => el.dataset.intent);
    await expect(intents('status')).toEqual(['neutral', 'primary', 'info', 'success']);
    await expect(intents('alert')).toEqual(['warning', 'danger']);
  },
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="Result of an action" description="Say what happened. No button when there is nothing to do.">
        <Alert
          intent="success"
          icon={<CheckCircleIcon />}
          title="Invoice sent"
          description="INV-2048 went to billing@northwind.example. Payment is due 14 March."
        />
      </Card>

      <Card variant="outline" title="Something to fix soon" description="One button that leads straight to the fix.">
        <Alert
          intent="warning"
          icon={<AlertTriangleIcon />}
          title="Your card expires in 5 days"
          description="Update it before 31 March to keep the Team plan."
          primaryAction={<Button intent="warning">Update card</Button>}
        />
      </Card>

      <Card variant="outline" title="Something failed" description="Say what went wrong and offer a way to try again.">
        <Alert
          intent="danger"
          icon={<XCircleIcon />}
          title="Import failed"
          description="The file has no email column. Add one and upload it again."
          primaryAction={<Button intent="danger">Upload again</Button>}
        />
      </Card>

      <Card variant="outline" title="Extra detail in the slot" description="Progress or a short list, under the text.">
        <Alert
          intent="info"
          icon={<InfoIcon />}
          title="Importing contacts"
          description="You can keep working. We email you when it is done."
        >
          <ProgressBar value={50} showLabel={false} />
        </Alert>
      </Card>

      <Card variant="outline" title="Long title and text" description="Both wrap. The icon and the button stay at the top.">
        <Alert
          intent="neutral"
          icon={<InfoIcon />}
          title="Scheduled maintenance on Sunday, 16 March, from 02:00 to 04:00 CET"
          description="Reports, exports and the API are unavailable during this time. Scheduled exports run as soon as maintenance ends, so you don't need to start them again."
          primaryAction={<Button intent="neutral">View status</Button>}
        />
      </Card>

      <Card variant="outline" title="Small, description only" description="Size s for tight places, such as above a field.">
        <Alert
          intent="warning"
          size="s"
          icon={<AlertTriangleIcon />}
          description="This number belongs to 3 contacts. All of them will get the message."
        />
      </Card>
    </div>
  ),
};

const INVOICES = [
  { name: 'INV-2051', detail: 'Northwind, $1,200.00', status: 'Overdue', intent: 'danger' },
  { name: 'INV-2050', detail: 'Brightside Studio, $480.00', status: 'Overdue', intent: 'danger' },
  { name: 'INV-2049', detail: 'Halden Logistics, $2,350.00', status: 'Sent', intent: 'info' },
  { name: 'INV-2048', detail: 'Northwind, $1,200.00', status: 'Paid', intent: 'success' },
  { name: 'INV-2047', detail: 'Kestrel Labs, $760.00', status: 'Paid', intent: 'success' },
] as const;

export const OnAPage: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Card variant="outline" title="Invoices">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', fontFamily: 'var(--dls-font-family)' }}>
        <Alert
          intent="danger"
          icon={<XCircleIcon />}
          title="2 invoices are overdue"
          description="INV-2050 and INV-2051 were due last week. Together they are $1,680.00."
          secondaryAction={<Button intent="danger">Download list</Button>}
          primaryAction={<Button intent="danger">Send reminders</Button>}
        />
        {INVOICES.map((invoice) => (
          <div key={invoice.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--dls-spacing-4)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-0-5)' }}>
              <span style={{ fontSize: 'var(--dls-text-m-font-size)', lineHeight: 'var(--dls-text-m-line-height)', fontWeight: 'var(--dls-font-weight-medium)', color: 'var(--dls-color-text-primary)' }}>{invoice.name}</span>
              <span style={{ fontSize: 'var(--dls-text-s-font-size)', lineHeight: 'var(--dls-text-s-line-height)', color: 'var(--dls-color-text-secondary)' }}>{invoice.detail}</span>
            </div>
            <div style={{ width: 'var(--dls-spacing-20)' }}>
              <Badge variant="soft" size="s" intent={invoice.intent}>{invoice.status}</Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  ),
};

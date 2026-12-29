import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect } from 'storybook/test';
import { Card } from '../card/Card';
import { Text } from '../text/Text';
import { Checkmark } from './Checkmark';

const meta = {
  title: 'Components/Checkmark',
  component: Checkmark,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Checkmark>;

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

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    size: 'm',
  },
};

// ---------------------------------------------------------------------------
// Without text next to it: the label tells screen readers what is done
// ---------------------------------------------------------------------------

export const WithLabel: Story = {
  args: {
    size: 's',
    label: 'Payment received',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Payment received' })).toBeVisible();
  },
};

// ---------------------------------------------------------------------------
// All sizes
// ---------------------------------------------------------------------------

export const AllSizes: Story = {
  args: {
    size: 'm',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="M (32px)">
        <Checkmark size="m" />
      </Section>
      <Section title="S (24px)">
        <Checkmark size="s" />
      </Section>
      <Section title="XS (16px)">
        <Checkmark size="xs" />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Inline comparison
// ---------------------------------------------------------------------------

export const InlineComparison: Story = {
  args: {
    size: 'm',
  },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dls-spacing-3)', alignItems: 'center' }}>
      <Checkmark size="m" />
      <Checkmark size="s" />
      <Checkmark size="xs" />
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

const PLANS = [
  { name: 'Starter', price: '$0 a month' },
  { name: 'Pro', price: '$49 a month, your plan', current: true },
  { name: 'Business', price: '$120 a month' },
];

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="Three checkmark sizes" description="Extra small in lists, medium for a single result.">
        <div style={row('6')}>
          {([['m', 'm, 32px'], ['s', 's, 24px'], ['xs', 'xs, 16px']] as const).map(([size, label]) => (
            <div key={size} style={row('2')}>
              <Checkmark size={size} />
              <Text description={label} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="What the plan includes" description="Extra small. It stays on the first line when text wraps.">
        <div style={stack}>
          {[
            'Unlimited invoices',
            'Up to 20 team members',
            'Automatic reminders by email and text message, in the language of each customer',
            'Priority support',
          ].map((feature) => (
            <div key={feature} style={row('2', 'flex-start')}>
              <div style={{ display: 'flex', paddingTop: 'var(--dls-spacing-0-5)' }}><Checkmark size="xs" /></div>
              <Text description={feature} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="Payment received" description="Medium, for one result that stands alone.">
        <div style={row('4')}>
          <Checkmark size="m" />
          <Text title="$1,240.00 received" description="From Harbor Foods on 28 December 2026" />
        </div>
      </Card>

      <Card variant="outline" title="Setup progress" description="Small, when each step has a line of detail.">
        <div style={stack}>
          {[
            ['Domain verified', 'billing.northwind.example'],
            ['Bank account connected', 'Payouts every Monday'],
            ['Tax details saved', 'VAT is added to each invoice'],
          ].map(([title, description]) => (
            <div key={title} style={row('3')}>
              <Checkmark size="s" />
              <Text title={title} description={description} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="Import finished" description="Names align left, numbers align right.">
        <div style={stack}>
          {[['Customers', '1,248'], ['Invoices', '9,310'], ['Products', '86']].map(([name, count]) => (
            <div key={name} style={{ ...row('2'), justifyContent: 'space-between' }}>
              <div style={row('2')}>
                <Checkmark size="xs" />
                <Text description={name} />
              </div>
              <Text description={count} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="Current plan" description="Only the plan in use has a checkmark.">
        <div style={stack}>
          {PLANS.map(({ name, price, current }) => (
            <div key={name} style={row('3')}>
              <Text title={name} description={price} />
              {current && <Checkmark size="s" />}
            </div>
          ))}
        </div>
      </Card>
    </div>
  ),
};

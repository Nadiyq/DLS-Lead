import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Radiobutton } from './Radiobutton';
import { RadiobuttonCard } from './RadiobuttonCard';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Text } from '../text/Text';

const meta = {
  title: 'Components/Radiobutton',
  component: Radiobutton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Radiobutton>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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
    checked: false,
    disabled: false,
    label: 'Option label',
    description: 'Description text',
    textPosition: 'right',
  },
};

// ---------------------------------------------------------------------------
// All states
// ---------------------------------------------------------------------------

export const AllStates: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Section title="Unselected">
        <Radiobutton label="Unchecked" />
      </Section>
      <Section title="Selected">
        <Radiobutton checked label="Checked" />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Disabled
// ---------------------------------------------------------------------------

export const Disabled: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Radiobutton disabled label="Unchecked disabled" />
      <Radiobutton checked disabled label="Checked disabled" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// With description
// ---------------------------------------------------------------------------

export const WithDescription: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Radiobutton checked label="Standard plan" description="Best for individuals" />
      <Radiobutton label="Pro plan" description="Best for teams and businesses" />
      <Radiobutton label="Enterprise" description="Custom solutions for large organizations" disabled />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// text position
// ---------------------------------------------------------------------------

export const TextPosition: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Section title="Right (default)">
        <Radiobutton checked label="Label text" description="Description text" textPosition="right" />
      </Section>
      <Section title="Left">
        <Radiobutton checked label="Label text" description="Description text" textPosition="left" />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Without label
// ---------------------------------------------------------------------------

export const WithoutLabel: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Radiobutton aria-label="Unselected" />
      <Radiobutton checked aria-label="Selected" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Interactive
// ---------------------------------------------------------------------------

export const Interactive: Story = {
  args: {},
  render: () => {
    const [selected, setSelected] = React.useState('b');

    const options = [
      { id: 'a', label: 'Option A' },
      { id: 'b', label: 'Option B' },
      { id: 'c', label: 'Option C' },
    ];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} role="radiogroup">
        {options.map(opt => (
          <Radiobutton
            key={opt.id}
            checked={selected === opt.id}
            label={opt.label}
            name="interactive-group"
            value={opt.id}
            onChange={() => setSelected(opt.id)}
          />
        ))}
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const stack = (gap: 2 | 4): React.CSSProperties => ({
  display: 'flex',
  flexDirection: 'column',
  gap: `var(--dls-spacing-${gap})`,
});

const gridOf = (min: number): React.CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))`,
  gap: 'var(--dls-spacing-10)',
});

const UseCase = ({ title, description, children }: { title: string; description: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
    <Text size="s" title={title} description={description} />
    {children}
  </div>
);

interface Option {
  label: string;
  description?: string;
}

interface OptionGroupProps {
  /** Accessible name of the group */
  name: string;
  options: Option[];
  /** Label of the option that is on at the start. Leave out for none. */
  initial?: string;
  card?: boolean;
  disabled?: boolean;
  textPosition?: 'right' | 'left';
  gap?: 2 | 4;
}

const OptionGroup = ({ name, options, initial, card = false, gap = 2, ...rest }: OptionGroupProps) => {
  const [value, setValue] = React.useState(initial);
  const group = React.useId();
  const Control = card ? RadiobuttonCard : Radiobutton;
  return (
    <div role="radiogroup" aria-label={name} style={stack(gap)}>
      {options.map(option => (
        <Control
          key={option.label}
          {...rest}
          {...option}
          name={group}
          value={option.label}
          checked={value === option.label}
          onChange={() => setValue(option.label)}
        />
      ))}
    </div>
  );
};

const PAYMENT_METHODS = [
  { id: 'visa', title: 'Visa ending in 4242', detail: 'Expires 08/2028', status: 'Valid', intent: 'success' as const },
  { id: 'mastercard', title: 'Mastercard ending in 8210', detail: 'Expires 01/2027', status: 'Expiring', intent: 'warning' as const },
  { id: 'sepa', title: 'SEPA direct debit', detail: 'Northwind GmbH, account ending in 3704', status: 'Valid', intent: 'success' as const },
  { id: 'amex', title: 'Amex ending in 1005', detail: 'Expired 11/2026', status: 'Expired', intent: 'danger' as const },
];

const RowToUse = () => {
  const [value, setValue] = React.useState('visa');
  const group = React.useId();
  return (
    <div role="radiogroup" aria-label="Payment method" style={stack(4)}>
      {PAYMENT_METHODS.map(method => (
        <div key={method.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--dls-spacing-2)' }}>
          <Radiobutton
            name={group}
            value={method.id}
            checked={value === method.id}
            aria-label={method.title}
            onChange={() => setValue(method.id)}
          />
          <div style={{ flex: 1 }}>
            <Text size="s" title={method.title} description={method.detail} />
          </div>
          <div style={{ width: 'var(--dls-spacing-20)' }}>
            <Badge variant="soft" size="s" intent={method.intent}>{method.status}</Badge>
          </div>
        </div>
      ))}
    </div>
  );
};

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-10)' }}>
      <div style={gridOf(320)}>
        <UseCase title="Pick one" description="Choosing another option clears the first one.">
          <OptionGroup
            name="Delivery"
            initial="Digital download"
            options={[
              { label: 'Standard delivery' },
              { label: 'Express delivery' },
              { label: 'Pickup in store' },
              { label: 'Digital download' },
            ]}
          />
        </UseCase>

        <UseCase title="Options that need explaining" description="The description says what happens after choosing.">
          <OptionGroup
            name="Payment"
            gap={4}
            initial="Monthly billing"
            options={[
              { label: 'Monthly billing', description: 'You will be charged once per month until the plan is canceled.' },
              { label: 'Pay by invoice', description: 'We email an invoice every month, due in 30 days.' },
            ]}
          />
        </UseCase>

        <UseCase title="A choice that changes the price" description="Cards give an important choice more weight.">
          <div style={stack(4)}>
            <OptionGroup
              card
              name="Billing period"
              initial="Annual billing"
              options={[
                { label: 'Annual billing', description: 'Pay once per year and receive a discounted rate.' },
                { label: 'Monthly billing', description: 'Pay every month and cancel at any time.' },
              ]}
            />
            <div>
              <Button>Continue to payment</Button>
            </div>
          </div>
        </UseCase>

        <UseCase title="Nothing chosen yet" description="Leave it empty when a default would be a guess.">
          <OptionGroup
            name="Reason for canceling"
            options={[
              { label: 'It costs too much' },
              { label: 'A feature is missing' },
              { label: 'We moved to another tool' },
              { label: 'The project ended' },
              { label: 'Something else' },
            ]}
          />
        </UseCase>

        <UseCase title="Long text" description="Both wrap, and the radio stays on the first line.">
          <OptionGroup
            name="Deleted projects"
            initial="Keep the files of deleted projects for 90 days, so that an owner can restore them"
            options={[
              {
                label: 'Keep the files of deleted projects for 90 days, so that an owner can restore them',
                description: 'After 90 days we delete the files, comments and version history for good. Exports that were downloaded before are not affected.',
              },
            ]}
          />
        </UseCase>

        <UseCase title="Not available" description="Say why it is locked, so nobody has to guess.">
          <OptionGroup
            card
            disabled
            name="Data region"
            initial="European Union"
            options={[
              { label: 'European Union', description: 'Set when the workspace was created' },
              { label: 'United States', description: 'Contact support to move your data' },
            ]}
          />
        </UseCase>

        <UseCase title="A few options that matter" description="Cards for two to four options with a description each.">
          <OptionGroup
            card
            name="Plan"
            initial="Team"
            options={[
              { label: 'Starter', description: 'Up to 3 people, $12 per month' },
              { label: 'Team', description: 'Up to 20 people, $49 per month' },
              { label: 'Business', description: 'Unlimited people, $129 per month' },
            ]}
          />
        </UseCase>

        <UseCase title="Text on the left" description="For settings, so all the controls share the right edge.">
          <OptionGroup
            name="Who can see new projects"
            gap={4}
            textPosition="left"
            initial="My team"
            options={[
              { label: 'Only me', description: 'Nobody else sees new projects' },
              { label: 'My team', description: 'Everyone in Design can open and edit' },
              { label: 'Whole workspace', description: 'All members can open, only the team can edit' },
            ]}
          />
        </UseCase>
      </div>

      <UseCase title="One row to use" description="The radio alone, in a list where the row already has a name.">
        <RowToUse />
      </UseCase>
    </div>
  ),
};

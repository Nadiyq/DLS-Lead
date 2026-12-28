import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, fn } from 'storybook/test';
import {
  Check as CheckIcon,
  ChevronDown as ChevronDownIcon,
  Minus as MinusIcon,
  Plus as PlusIcon,
  Search as SearchIcon,
  Send as SendIcon,
  User as UserIcon,
} from 'lucide-react';
import { InputGroup } from './InputGroup';
import { Card } from '../card/Card';
import { Text } from '../text/Text';

const meta = {
  title: 'Components/InputGroup',
  component: InputGroup,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story, { parameters }) =>
      parameters.layout === 'padded' ? (
        <Story />
      ) : (
        <div style={{ width: 320 }}>
          <Story />
        </div>
      ),
  ],
} satisfies Meta<typeof InputGroup>;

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
    buttonLabel: 'Button',
    location: 'start',
    size: 'm',
    placeholder: 'Type…',
  },
};

// ---------------------------------------------------------------------------
// All locations
// ---------------------------------------------------------------------------

export const AllLocations: Story = {
  args: {
    buttonLabel: 'Button',
    placeholder: 'Type…',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="Start">
        <InputGroup buttonLabel="Button" location="start" placeholder="Type…" />
      </Section>
      <Section title="End">
        <InputGroup buttonLabel="Button" location="end" placeholder="Type…" />
      </Section>
      <Section title="Both">
        <InputGroup buttonLabel={['Start', 'End']} location="both" placeholder="Type…" />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Sizes: Story = {
  args: {
    buttonLabel: 'Button',
    placeholder: 'Type…',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="Medium (default)">
        <InputGroup buttonLabel="Button" size="m" placeholder="Type…" />
      </Section>
      <Section title="Small">
        <InputGroup buttonLabel="Button" size="s" placeholder="Type…" />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Disabled
// ---------------------------------------------------------------------------

export const Disabled: Story = {
  args: {
    buttonLabel: 'Button',
    placeholder: 'Type…',
    disabled: true,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="Fully disabled">
        <InputGroup buttonLabel="Button" location="start" placeholder="Type…" disabled />
      </Section>
      <Section title="Start button disabled">
        <InputGroup buttonLabel="Button" location="start" placeholder="Type…" startDisabled />
      </Section>
      <Section title="End button disabled">
        <InputGroup buttonLabel="Button" location="end" placeholder="Type…" endDisabled />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Interactive
// ---------------------------------------------------------------------------

export const Interactive: Story = {
  args: {
    buttonLabel: 'Button',
    placeholder: 'Type…',
  },
  render: () => {
    const [value, setValue] = React.useState(0);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)' }}>
        <InputGroup
          buttonLabel={['Remove one', 'Add one']}
          buttonIcon={[<MinusIcon />, <PlusIcon />]}
          buttonIconOnly
          aria-label="Counter"
          location="both"
          value={value}
          onStartClick={() => setValue((v) => v - 1)}
          onEndClick={() => setValue((v) => v + 1)}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (!Number.isNaN(n)) setValue(n);
          }}
          style={{ textAlign: 'center' } as React.CSSProperties}
        />
        <span style={{ fontFamily: 'var(--dls-font-family)', fontSize: 13, color: 'var(--dls-color-text-secondary)' }}>
          Counter: {value}
        </span>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Label, hint and error, as in every other field
// ---------------------------------------------------------------------------

export const LabelHintError: Story = {
  args: { buttonLabel: 'Apply' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <InputGroup location="end" buttonLabel="Apply" label="Promo code" hint="One code per order" placeholder="SPRING-20" />
      <InputGroup location="end" buttonLabel="Redeem" label="Gift card" error="Code has expired" defaultValue="GIFT-0042" />
    </div>
  ),
  play: async ({ canvas }) => {
    const field = canvas.getByLabelText('Gift card');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription('Code has expired');
  },
};

// ---------------------------------------------------------------------------
// Icon-only buttons keep their label as the accessible name
// ---------------------------------------------------------------------------

export const IconButtons: Story = {
  args: {
    location: 'both',
    buttonLabel: ['Remove a seat', 'Add a seat'],
    buttonIcon: [<MinusIcon />, <PlusIcon />],
    buttonIconOnly: true,
    label: 'Seats',
    defaultValue: '10',
    onStartClick: fn(),
    onEndClick: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const add = canvas.getByRole('button', { name: 'Add a seat' });
    await expect(add.offsetWidth).toBe(31);
    await userEvent.click(add);
    await expect(args.onEndClick).toHaveBeenCalledOnce();
    await expect(args.onStartClick).not.toHaveBeenCalled();
  },
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const spread = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--dls-spacing-4)' } as const;

export const UseCases: Story = {
  args: { buttonLabel: 'Apply' },
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card type="outline" title="Apply a code" description="The most common use: type a value, then press the button.">
        <div style={spread}>
          <Text title="Order summary" description="2 items, $148.00" />
          <div style={{ width: 258, maxWidth: '100%' }}>
            <InputGroup location="end" buttonLabel="Apply" aria-label="Promo code" defaultValue="SPRING-20" />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Copy a long value" description="The text is cut off, and the button stays in view.">
        <div style={spread}>
          <Text title="Share invoice" description="INV-1042" />
          <div style={{ width: 250, maxWidth: '100%' }}>
            <InputGroup location="end" buttonLabel="Copy" aria-label="Link to INV-1042" defaultValue="https://app.northwind.example/invoices/INV-1042" readOnly />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Search with an icon button" description="The icon alone, for an action people know by sight.">
        <div style={spread}>
          <Text title="Customers" description="1,284 active" />
          <div style={{ width: 228, maxWidth: '100%' }}>
            <InputGroup buttonLabel="Search" buttonIcon={<SearchIcon />} buttonIconOnly aria-label="Search customers" placeholder="Search customers" />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Send an invite" description="Icons in the field and in the button.">
        <div style={spread}>
          <Text title="Team members" description="6 of 10 seats used" />
          <div style={{ width: 274, maxWidth: '100%' }}>
            <InputGroup location="end" buttonLabel="Send" buttonIcon={<SendIcon />} iconStart={<UserIcon />} iconEnd={<CheckIcon />} type="email" aria-label="Email address" placeholder="Email address" />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Choose the unit first" description="A button in front changes what the value means.">
        <div style={spread}>
          <Text title="Monthly budget" description="Marketing, January" />
          <div style={{ width: 266, maxWidth: '100%' }}>
            <InputGroup buttonLabel="USD" buttonIconEnd={<ChevronDownIcon />} iconStart="$" iconEnd={<CheckIcon />} inputMode="decimal" aria-label="Monthly budget" placeholder="10" />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Change a number" description="One button on each side, for small steps.">
        <div style={spread}>
          <Text title="Seats" description="$12.00 per seat" />
          <div style={{ width: 260, maxWidth: '100%' }}>
            <InputGroup location="both" buttonLabel={['Remove a seat', 'Add a seat']} buttonIcon={[<MinusIcon />, <PlusIcon />]} buttonIconOnly inputMode="numeric" aria-label="Seats" defaultValue="10" />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Show an error" description="The value was not accepted. The button stays active.">
        <div style={spread}>
          <Text title="Gift card" description="Balance $0.00" />
          <div style={{ width: 267, maxWidth: '100%' }}>
            <InputGroup location="end" buttonLabel="Redeem" aria-label="Gift card code" value="GIFT-0042" clearable error="Code has expired" onChange={() => {}} />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Disabled" description="Nothing can be typed or pressed until the plan changes.">
        <div style={spread}>
          <Text title="Custom domain" description="Available on the Business plan" />
          <div style={{ width: 267, maxWidth: '100%' }}>
            <InputGroup location="end" buttonLabel="Verify" aria-label="Custom domain" defaultValue="app.meridian.example" disabled />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Small, in a toolbar" description="Next to a table, where space is tight.">
        <div style={spread}>
          <Text title="Invoices" description="Page 3 of 24" />
          <div style={{ width: 214, maxWidth: '100%' }}>
            <InputGroup size="s" location="end" buttonLabel="Go" aria-label="Go to page" inputMode="numeric" defaultValue="3" />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Small, on both sides" description="Steps for a value that can also be typed.">
        <div style={spread}>
          <Text title="Floor plan" description="Warehouse, Rotterdam" />
          <div style={{ width: 231, maxWidth: '100%' }}>
            <InputGroup size="s" location="both" buttonLabel={['Zoom out', 'Zoom in']} buttonIcon={[<MinusIcon />, <PlusIcon />]} buttonIconOnly aria-label="Zoom" defaultValue="100%" />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Set a size with its unit" description="Letter and unit in the field, steps on both sides.">
        <div style={spread}>
          <Text title="Banner image" description="Home page" />
          <div style={{ width: 204, maxWidth: '100%' }}>
            <InputGroup location="both" buttonLabel={['Narrower', 'Wider']} buttonIcon={[<MinusIcon />, <PlusIcon />]} buttonIconOnly iconStart="W" iconEnd="px" inputMode="numeric" aria-label="Width in pixels" placeholder="320" />
          </div>
        </div>
      </Card>

      <Card type="outline" title="Small, with the button first" description="A unit in front, in a dense form.">
        <div style={spread}>
          <Text title="Package weight" description="Order 1042" />
          <div style={{ width: 243, maxWidth: '100%' }}>
            <InputGroup size="s" buttonLabel="kg" inputMode="decimal" aria-label="Package weight" defaultValue="24.5" />
          </div>
        </div>
      </Card>
    </div>
  ),
};

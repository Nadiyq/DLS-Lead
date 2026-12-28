import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { ButtonInputGroup } from './ButtonInputGroup';
import { Card } from '../card/Card';
import { Text } from '../text/Text';

const meta = {
  title: 'Components/ButtonInputGroup',
  component: ButtonInputGroup,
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
} satisfies Meta<typeof ButtonInputGroup>;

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
        <ButtonInputGroup buttonLabel="Button" location="start" placeholder="Type…" />
      </Section>
      <Section title="End">
        <ButtonInputGroup buttonLabel="Button" location="end" placeholder="Type…" />
      </Section>
      <Section title="Both">
        <ButtonInputGroup buttonLabel={['Start', 'End']} location="both" placeholder="Type…" />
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
        <ButtonInputGroup buttonLabel="Button" size="m" placeholder="Type…" />
      </Section>
      <Section title="Small">
        <ButtonInputGroup buttonLabel="Button" size="s" placeholder="Type…" />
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
        <ButtonInputGroup buttonLabel="Button" location="start" placeholder="Type…" disabled />
      </Section>
      <Section title="Start button disabled">
        <ButtonInputGroup buttonLabel="Button" location="start" placeholder="Type…" startDisabled />
      </Section>
      <Section title="End button disabled">
        <ButtonInputGroup buttonLabel="Button" location="end" placeholder="Type…" endDisabled />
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
        <ButtonInputGroup
          buttonLabel={['−', '+']}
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
          <ButtonInputGroup location="end" buttonLabel="Apply" aria-label="Promo code" defaultValue="SPRING-20" />
        </div>
      </Card>

      <Card type="outline" title="Copy a long value" description="The text is cut off, and the button stays in view.">
        <div style={spread}>
          <Text title="Share invoice" description="INV-1042" />
          <ButtonInputGroup
            location="end"
            buttonLabel="Copy"
            aria-label="Link to INV-1042"
            defaultValue="https://app.northwind.example/invoices/INV-1042"
            readOnly
          />
        </div>
      </Card>

      <Card type="outline" title="Disabled" description="Nothing can be typed or pressed until the plan changes.">
        <div style={spread}>
          <Text title="Custom domain" description="Available on the Business plan" />
          <ButtonInputGroup location="end" buttonLabel="Verify" aria-label="Custom domain" defaultValue="app.meridian.example" disabled />
        </div>
      </Card>

      <Card type="outline" title="Small, in a toolbar" description="Next to a table, where space is tight.">
        <div style={spread}>
          <Text title="Invoices" description="Page 3 of 24" />
          <ButtonInputGroup size="s" location="end" buttonLabel="Go" aria-label="Go to page" inputMode="numeric" defaultValue="3" />
        </div>
      </Card>
    </div>
  ),
};

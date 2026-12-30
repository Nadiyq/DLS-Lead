import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { RadiobuttonCard } from './RadiobuttonCard';

const meta = {
  title: 'Components/RadiobuttonCard',
  component: RadiobuttonCard,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof RadiobuttonCard>;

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
    label: 'Label text',
    description: 'Description text',
    textPosition: 'right',
  },
};

// ---------------------------------------------------------------------------
// Selected vs unselected
// ---------------------------------------------------------------------------

export const SelectionStates: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <RadiobuttonCard label="Unselected" description="Not checked" />
      <RadiobuttonCard checked label="Selected" description="Currently checked" />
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
        <RadiobuttonCard checked label="Label text" description="Description text" textPosition="right" />
      </Section>
      <Section title="Left">
        <RadiobuttonCard checked label="Label text" description="Description text" textPosition="left" />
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
    <div style={{ display: 'flex', gap: 16 }}>
      <RadiobuttonCard disabled label="Disabled unchecked" description="Cannot interact" />
      <RadiobuttonCard checked disabled label="Disabled checked" description="Cannot interact" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Interactive group
// ---------------------------------------------------------------------------

export const InteractiveGroup: Story = {
  args: {},
  render: () => {
    const [selected, setSelected] = React.useState('standard');

    const options = [
      { id: 'standard', label: 'Standard plan', description: 'Best for individuals' },
      { id: 'pro', label: 'Pro plan', description: 'Best for teams and businesses' },
      { id: 'enterprise', label: 'Enterprise', description: 'Custom solutions for large organizations' },
    ];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 280 }} role="radiogroup" aria-label="Plan">
        {options.map(opt => (
          <RadiobuttonCard
            key={opt.id}
            checked={selected === opt.id}
            onChange={() => setSelected(opt.id)}
            label={opt.label}
            description={opt.description}
            name="plan-group"
            value={opt.id}
          />
        ))}
      </div>
    );
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { SwitcherCard } from './SwitcherCard';

const meta = {
  title: 'Components/SwitcherCard',
  component: SwitcherCard,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof SwitcherCard>;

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
      <SwitcherCard label="Off" description="Not active" />
      <SwitcherCard checked label="On" description="Currently active" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Text position
// ---------------------------------------------------------------------------

export const TextPosition: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Section title="Right (default)">
        <SwitcherCard checked label="Label text" description="Description text" textPosition="right" />
      </Section>
      <Section title="Left">
        <SwitcherCard checked label="Label text" description="Description text" textPosition="left" />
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
      <SwitcherCard disabled label="Disabled off" description="Cannot interact" />
      <SwitcherCard checked disabled label="Disabled on" description="Cannot interact" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Interactive group
// ---------------------------------------------------------------------------

export const InteractiveGroup: Story = {
  args: {},
  render: () => {
    const [settings, setSettings] = React.useState({
      email: true,
      push: false,
      sms: false,
    });

    const toggle = (key: keyof typeof settings) => {
      setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 280 }}>
        <SwitcherCard
          checked={settings.email}
          onChange={() => toggle('email')}
          label="Email notifications"
          description="Receive updates via email"
        />
        <SwitcherCard
          checked={settings.push}
          onChange={() => toggle('push')}
          label="Push notifications"
          description="Get real-time alerts on your device"
        />
        <SwitcherCard
          checked={settings.sms}
          onChange={() => toggle('sms')}
          label="SMS alerts"
          description="Text message notifications"
        />
      </div>
    );
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Switcher } from './Switcher';
import { SwitcherCard } from './SwitcherCard';
import { Badge } from '../Badge';
import { Text } from '../text/Text';
import { TextField } from '../text-field/TextField';
import { Fit } from '../_helpers/StoryLayout';

const meta = {
  title: 'Components/Switcher',
  component: Switcher,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Switcher>;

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
    label: 'Enable notifications',
    description: 'Receive alerts when something changes',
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
      <Section title="Unchecked">
        <Switcher label="Unchecked" />
      </Section>
      <Section title="Checked">
        <Switcher checked label="Checked" />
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
      <Switcher disabled label="Off disabled" />
      <Switcher checked disabled label="On disabled" />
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
      <Switcher checked label="Email notifications" description="Receive updates via email" />
      <Switcher label="Push notifications" description="Get real-time alerts on your device" />
      <Switcher label="SMS alerts" description="Text message notifications for urgent items" disabled />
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
        <Switcher checked label="Label text" description="Description text" textPosition="right" />
      </Section>
      <Section title="Left">
        <Switcher checked label="Label text" description="Description text" textPosition="left" />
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
      <Switcher aria-label="Unselected" />
      <Switcher checked aria-label="Selected" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Interactive
// ---------------------------------------------------------------------------

export const Interactive: Story = {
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
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Switcher
          checked={settings.email}
          label="Email notifications"
          description="Receive updates via email"
          onChange={() => toggle('email')}
        />
        <Switcher
          checked={settings.push}
          label="Push notifications"
          description="Get real-time alerts on your device"
          onChange={() => toggle('push')}
        />
        <Switcher
          checked={settings.sms}
          label="SMS alerts"
          description="Text message notifications"
          onChange={() => toggle('sms')}
        />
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

interface Setting {
  label: string;
  description?: string;
  /** On at the start */
  on?: boolean;
}

interface SettingGroupProps {
  /** Accessible name of the group */
  name: string;
  settings: Setting[];
  card?: boolean;
  disabled?: boolean;
  textPosition?: 'right' | 'left';
  gap?: 2 | 4;
}

const SettingGroup = ({ name, settings, card = false, gap = 2, ...rest }: SettingGroupProps) => {
  const [on, setOn] = React.useState(() => settings.filter(s => s.on).map(s => s.label));
  const Control = card ? SwitcherCard : Switcher;
  return (
    <div role="group" aria-label={name} style={stack(gap)}>
      {settings.map(({ label, description }) => (
        <Control
          key={label}
          {...rest}
          label={label}
          description={description}
          checked={on.includes(label)}
          onChange={checked => setOn(prev => (checked ? [...prev, label] : prev.filter(l => l !== label)))}
        />
      ))}
    </div>
  );
};

const OwnOptions = () => {
  const [on, setOn] = React.useState(true);
  const [email, setEmail] = React.useState('priya.nair@northwind.com');
  return (
    <div style={stack(4)}>
      <Switcher label="Send a daily report" description="Every day at 18:00" checked={on} onChange={setOn} />
      {on && (
        <Fit steps={7}>
          <TextField label="Send the report to" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        </Fit>
      )}
    </div>
  );
};

const MainSwitch = () => {
  const [on, setOn] = React.useState(false);
  return (
    <div style={stack(4)}>
      <Switcher label="Email notifications" description="Turn on to choose what we send you" checked={on} onChange={setOn} />
      <SettingGroup
        name="Emails"
        disabled={!on}
        settings={[{ label: 'Comments', on: true }, { label: 'Mentions', on: true }, { label: 'Invoices' }]}
      />
    </div>
  );
};

const INTEGRATIONS = [
  { title: 'Slack', detail: 'Posts new comments to a channel', status: 'Active', intent: 'success' as const, on: true },
  { title: 'GitHub', detail: 'Links pull requests to tasks', status: 'Active', intent: 'success' as const, on: true },
  { title: 'Google Drive', detail: 'Sign in again to sync files', status: 'Expired', intent: 'danger' as const, on: true },
  { title: 'Zoom', detail: 'Adds a call link to meetings', status: 'Beta', intent: 'info' as const, on: false },
];

const SwitchPerRow = () => {
  const [on, setOn] = React.useState(() => INTEGRATIONS.filter(i => i.on).map(i => i.title));
  return (
    <div role="group" aria-label="Integrations" style={stack(4)}>
      {INTEGRATIONS.map(({ title, detail, status, intent }) => (
        <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 'var(--dls-spacing-2)' }}>
          <div style={{ flex: 1 }}>
            <Text size="s" title={title} description={detail} />
          </div>
          <div style={{ width: 'var(--dls-spacing-20)' }}>
            <Badge variant="soft" size="s" intent={intent}>{status}</Badge>
          </div>
          <Switcher
            aria-label={title}
            checked={on.includes(title)}
            onChange={checked => setOn(prev => (checked ? [...prev, title] : prev.filter(t => t !== title)))}
          />
        </div>
      ))}
    </div>
  );
};

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={gridOf(320)}>
      <UseCase title="Settings that apply at once" description="No Save button is needed after turning one on.">
        <SettingGroup
          name="Preferences"
          settings={[
            { label: 'Enable dark mode', on: true },
            { label: 'Play a sound for new messages' },
            { label: 'Show keyboard shortcuts', on: true },
            { label: 'Open links in a new tab' },
          ]}
        />
      </UseCase>

      <UseCase title="Settings that need explaining" description="The description says what happens when it is on.">
        <SettingGroup
          name="Data"
          gap={4}
          settings={[
            { label: 'Weekly summary', description: 'Every Monday at 9:00, sent by email', on: true },
            { label: 'Share usage data', description: 'Anonymous, it helps us find slow pages' },
          ]}
        />
      </UseCase>

      <UseCase title="A few settings that matter" description="Cards for two to four settings with a description each.">
        <SettingGroup
          card
          name="Editor"
          settings={[
            { label: 'Auto-save changes', description: 'Automatically save updates without manual confirmation.', on: true },
            { label: 'Use compact layout', description: 'Reduce spacing to display more content on the screen.' },
          ]}
        />
      </UseCase>

      <UseCase title="Text on the left" description="For settings, so all the switches share the right edge.">
        <SettingGroup
          name="Messages"
          gap={4}
          textPosition="left"
          settings={[
            { label: 'Allow notifications', description: 'Receive alerts and important updates from the system.' },
            { label: 'Read receipts', description: 'Others see when you have read a message', on: true },
            { label: 'Online status', description: 'Show that you are active in this workspace', on: true },
          ]}
        />
      </UseCase>

      <UseCase title="Long text" description="Both wrap, and the switch stays on the first line.">
        <SettingGroup
          name="Storage"
          settings={[
            {
              label: 'Delete the files of closed projects after 90 days, so that storage stays under the limit',
              description: 'Owners get an email seven days before. Exports that were downloaded before are not affected.',
              on: true,
            },
          ]}
        />
      </UseCase>

      <UseCase title="Not available" description="Say why it is locked, so nobody has to guess.">
        <SettingGroup
          card
          disabled
          name="Security"
          settings={[
            { label: 'Two-step verification', description: 'Required for everyone in this workspace', on: true },
            { label: 'Single sign-on', description: 'Available on the Business plan' },
          ]}
        />
      </UseCase>

      <UseCase title="A setting with its own options" description="Show the options only while the switch is on.">
        <OwnOptions />
      </UseCase>

      <UseCase title="One main switch" description="While it is off, the settings under it are locked.">
        <MainSwitch />
      </UseCase>

      <UseCase title="One switch per row" description="The switch alone, in a list where the row already has a name.">
        <SwitchPerRow />
      </UseCase>
    </div>
  ),
};

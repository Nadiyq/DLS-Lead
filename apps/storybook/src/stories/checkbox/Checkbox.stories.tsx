import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Checkbox } from './Checkbox';
import type { CheckboxProps } from './Checkbox';
import { CheckboxBox } from './CheckboxBox';
import type { CheckboxBoxProps } from './CheckboxBox';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Text } from '../text/Text';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Checkbox>;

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
    indeterminate: false,
    disabled: false,
    label: 'Accept terms',
    description: 'You agree to our terms of service',
    textOrientation: 'right',
  },
};

// ---------------------------------------------------------------------------
// All types
// ---------------------------------------------------------------------------

export const AllTypes: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Section title="Unselected">
        <Checkbox label="Unchecked" />
      </Section>
      <Section title="Selected">
        <Checkbox checked label="Checked" />
      </Section>
      <Section title="Indeterminate">
        <Checkbox indeterminate label="Indeterminate" />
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
      <Checkbox disabled label="Unchecked disabled" />
      <Checkbox checked disabled label="Checked disabled" />
      <Checkbox indeterminate disabled label="Indeterminate disabled" />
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
      <Checkbox checked label="Email notifications" description="Receive updates via email" />
      <Checkbox label="Push notifications" description="Get real-time alerts on your device" />
      <Checkbox label="SMS alerts" description="Text message notifications for urgent items" disabled />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Text orientation
// ---------------------------------------------------------------------------

export const TextOrientation: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Section title="Right (default)">
        <Checkbox checked label="Label text" description="Description text" textOrientation="right" />
      </Section>
      <Section title="Left">
        <Checkbox checked label="Label text" description="Description text" textOrientation="left" />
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
      <Checkbox aria-label="Unselected" />
      <Checkbox checked aria-label="Selected" />
      <Checkbox indeterminate aria-label="Indeterminate" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Interactive
// ---------------------------------------------------------------------------

export const Interactive: Story = {
  args: {},
  render: () => {
    const [items, setItems] = React.useState([
      { id: 'a', label: 'Option A', checked: true },
      { id: 'b', label: 'Option B', checked: false },
      { id: 'c', label: 'Option C', checked: true },
    ]);

    const allChecked = items.every(i => i.checked);
    const noneChecked = items.every(i => !i.checked);

    const toggleItem = (id: string, val: boolean) => {
      setItems(prev => prev.map(i => (i.id === id ? { ...i, checked: val } : i)));
    };

    const toggleAll = (val: boolean) => {
      setItems(prev => prev.map(i => ({ ...i, checked: val })));
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Checkbox
          checked={allChecked}
          indeterminate={!allChecked && !noneChecked}
          label="Select all"
          onChange={toggleAll}
        />
        <div style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map(item => (
            <Checkbox
              key={item.id}
              checked={item.checked}
              label={item.label}
              onChange={val => toggleItem(item.id, val)}
            />
          ))}
        </div>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const LiveCheckbox = ({ checked = false, ...props }: CheckboxProps) => {
  const [on, setOn] = React.useState(checked);
  return <Checkbox {...props} checked={on} onChange={setOn} />;
};

const LiveCheckboxBox = ({ checked = false, ...props }: CheckboxBoxProps) => {
  const [on, setOn] = React.useState(checked);
  return <CheckboxBox {...props} checked={on} onChange={setOn} />;
};

const UseCase = ({ title, description, children }: { title: string; description: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
    <Text size="s" title={title} description={description} />
    {children}
  </div>
);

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

interface GroupItem {
  id: string;
  checked: boolean;
}

/** State for a group with one checkbox that turns the whole group on or off. */
const useGroup = <T extends GroupItem>(initial: T[]) => {
  const [items, setItems] = React.useState(initial);
  const count = items.filter(item => item.checked).length;
  return {
    items,
    count,
    all: { checked: count === items.length, indeterminate: count > 0 && count < items.length },
    toggle: (id: string, checked: boolean) => setItems(prev => prev.map(item => (item.id === id ? { ...item, checked } : item))),
    toggleAll: (checked: boolean) => setItems(prev => prev.map(item => ({ ...item, checked }))),
  };
};

const COLUMNS = [
  { id: 'name', label: 'Name', checked: true },
  { id: 'email', label: 'Email', checked: true },
  { id: 'phone', label: 'Phone number', checked: false },
  { id: 'address', label: 'Billing address', checked: false },
];

const SelectAll = () => {
  const { items, all, toggle, toggleAll } = useGroup(COLUMNS);
  return (
    <div style={stack(2)}>
      <Checkbox {...all} label="All columns" onChange={toggleAll} />
      <div style={{ ...stack(2), paddingLeft: 'var(--dls-spacing-6)' }}>
        {items.map(item => (
          <Checkbox key={item.id} checked={item.checked} label={item.label} onChange={on => toggle(item.id, on)} />
        ))}
      </div>
    </div>
  );
};

const INVOICES = [
  { id: 'INV-2051', detail: 'Northwind, $1,200.00', status: 'Overdue', intent: 'danger' as const, checked: true },
  { id: 'INV-2050', detail: 'Brightline Studio, $860.00', status: 'Overdue', intent: 'danger' as const, checked: true },
  { id: 'INV-2049', detail: 'Halden Logistics, $2,350.00', status: 'Sent', intent: 'info' as const, checked: false },
  { id: 'INV-2048', detail: 'Northwind, $1,200.00', status: 'Paid', intent: 'success' as const, checked: false },
];

const RowsToActOn = () => {
  const { items, count, all, toggle, toggleAll } = useGroup(INVOICES);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--dls-spacing-4)' }}>
        <Checkbox {...all} label={`${count} of ${items.length} selected`} onChange={toggleAll} />
        <Button variant="soft" disabled={count === 0}>Send reminder</Button>
      </div>
      <div style={stack(4)}>
        {items.map(item => (
          <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--dls-spacing-2)' }}>
            <Checkbox checked={item.checked} aria-label={`Select ${item.id}`} onChange={on => toggle(item.id, on)} />
            <div style={{ flex: 1 }}>
              <Text size="s" title={item.id} description={item.detail} />
            </div>
            <div style={{ width: 'var(--dls-spacing-20)' }}>
              <Badge variant="soft" size="s" intent={item.intent}>{item.status}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-10)' }}>
      <div style={gridOf(320)}>
        <UseCase title="Pick any number" description="Each option works on its own. Picking none is fine too.">
          <div style={stack(2)}>
            <LiveCheckbox checked label="Email notifications" />
            <LiveCheckbox label="SMS notifications" />
            <LiveCheckbox checked label="Push notifications" />
            <LiveCheckbox label="In-app notifications" />
          </div>
        </UseCase>

        <UseCase title="One optional setting" description="The description says what turning it on does.">
          <LiveCheckbox
            checked
            label="Enable email notifications"
            description="Get updates about important changes, account activity, and system alerts."
          />
        </UseCase>

        <UseCase title="Agree before continuing" description="The box gives the step more weight than plain text.">
          <div style={{ ...stack(4), alignItems: 'flex-start' }}>
            <LiveCheckboxBox
              checked
              label="I agree to the terms and conditions"
              description="You confirm that you have read and accepted the Terms of Service and Privacy Policy."
            />
            <Button>Create account</Button>
          </div>
        </UseCase>

        <UseCase title="Select all" description="The first one shows a dash when only some are on.">
          <SelectAll />
        </UseCase>

        <UseCase title="Long text" description="Both wrap, and the checkbox stays on the first line.">
          <LiveCheckbox
            checked
            label="Share anonymous usage data with the product team, including pages visited and errors"
            description="We use it to find slow pages and broken steps. It never includes customer names, files or messages, and you can turn it off at any time."
          />
        </UseCase>

        <UseCase title="Not available" description="Say why it is locked, so nobody has to guess.">
          <div style={stack(2)}>
            <CheckboxBox disabled label="Single sign-on" description="Available on the Business plan" />
            <CheckboxBox checked disabled label="Audit log" description="Always on for your plan" />
          </div>
        </UseCase>

        <UseCase title="A few options that matter" description="Boxes for two to four options with a description each.">
          <div style={stack(2)}>
            <LiveCheckboxBox checked label="Contacts" description="Names, emails and phone numbers" />
            <LiveCheckboxBox checked label="Invoices" description="The last 24 months" />
            <LiveCheckboxBox label="Projects" description="With their tasks and files" />
          </div>
        </UseCase>

        <UseCase title="Text on the left" description="For settings, so all the controls share the right edge.">
          <div style={stack(4)}>
            <LiveCheckbox checked textOrientation="left" label="Weekly summary" description="Every Monday morning" />
            <LiveCheckbox checked textOrientation="left" label="Mentions" description="When someone writes your name" />
            <LiveCheckbox textOrientation="left" label="Invoice reminders" description="Three days before the due date" />
          </div>
        </UseCase>
      </div>

      <UseCase title="Rows to act on" description="The checkbox alone, in a list where the row already has a name.">
        <RowsToActOn />
      </UseCase>
    </div>
  ),
};

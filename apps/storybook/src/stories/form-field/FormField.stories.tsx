import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Eye as EyeIcon, Lock as LockIcon, Search as SearchIcon } from 'lucide-react';
import { FormField } from './FormField';
import { Card } from '../card/Card';
import { ChipInput } from '../chip-input/ChipInput';
import { DateInput } from '../date-input/DateInput';
import { DateRangeInput } from '../date-range-input/DateRangeInput';
import { Dropdown } from '../dropdown/Dropdown';
import { InputField } from '../input-field/InputField';
import { OtpInput } from '../otp-input/OtpInput';
import { PhoneInput } from '../phone-input/PhoneInput';
import { SlotInput } from '../slot-input/SlotInput';
import { Textarea } from '../textarea/Textarea';

const meta = {
  title: 'Components/FormField',
  component: FormField,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 364 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, fontFamily: 'var(--dls-font-family)', color: 'var(--dls-color-text-primary)' }}>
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
    label: 'Label',
    hint: 'Hint',
    orientation: 'vertical',
    children: <SlotInput placeholder="Type..." />,
  },
};

// ---------------------------------------------------------------------------
// Vertical layout
// ---------------------------------------------------------------------------

export const Vertical: Story = {
  args: {
    label: 'Label',
    children: <SlotInput placeholder="Type..." />,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 364 }}>
      <Section title="Label only">
        <FormField label="Email">
          <SlotInput placeholder="you@example.com" />
        </FormField>
      </Section>
      <Section title="Label + hint">
        <FormField label="Email" hint="We will never share your email.">
          <SlotInput placeholder="you@example.com" />
        </FormField>
      </Section>
      <Section title="Label + info icon">
        <FormField label="Password" showInfo hint="Must be at least 8 characters.">
          <SlotInput placeholder="Enter password" />
        </FormField>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Horizontal layout
// ---------------------------------------------------------------------------

export const Horizontal: Story = {
  args: {
    label: 'Label',
    children: <SlotInput placeholder="Type..." />,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 364 }}>
      <Section title="Label only">
        <FormField label="Email" orientation="horizontal">
          <SlotInput placeholder="you@example.com" />
        </FormField>
      </Section>
      <Section title="Label + hint">
        <FormField label="Email" hint="Required" orientation="horizontal">
          <SlotInput placeholder="you@example.com" />
        </FormField>
      </Section>
      <Section title="Label + info icon">
        <FormField label="Password" showInfo orientation="horizontal">
          <SlotInput placeholder="Enter password" />
        </FormField>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// With different inputs
// ---------------------------------------------------------------------------

export const WithDifferentInputs: Story = {
  args: {
    label: 'Label',
    children: <SlotInput placeholder="Type..." />,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 364 }}>
      <Section title="With icon input">
        <FormField label="Search" hint="Find anything.">
          <SlotInput iconStart={<SearchIcon />} placeholder="Search..." />
        </FormField>
      </Section>
      <Section title="With slot input">
        <FormField label="Amount" hint="Enter value in USD.">
          <SlotInput
            placeholder="0.00"
            slotRight={
              <span style={{
                display: 'inline-flex', alignItems: 'center', padding: '0 6px',
                height: 20, borderRadius: 4, fontSize: 12, fontWeight: 600,
                background: 'var(--dls-color-surface-subtle)', color: 'var(--dls-color-text-secondary)',
              }}>USD</span>
            }
          />
        </FormField>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Disabled
// ---------------------------------------------------------------------------

export const Disabled: Story = {
  args: {
    label: 'Email',
    hint: 'Contact email address.',
    disabled: true,
    children: <SlotInput placeholder="you@example.com" disabled />,
  },
};

// ---------------------------------------------------------------------------
// Use cases — the same examples as in the Figma playground
// ---------------------------------------------------------------------------

const PEOPLE = [
  { value: 'priya', label: 'Priya Nair', avatarSrc: 'https://i.pravatar.cc/300?img=5' },
  { value: 'tom', label: 'Tom Becker', avatarInitials: 'TB' },
];
const TIME_ZONES = [
  { value: 'kyiv', label: 'Kyiv (GMT+2)' },
  { value: 'new-york', label: 'New York (GMT-5)' },
];
const PLANS = [
  { value: 'team-monthly', label: 'Team, billed monthly' },
  { value: 'team-yearly', label: 'Team, billed yearly' },
];

const Form = ({ children, width = 364 }: { children: React.ReactNode; width?: number }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', width: '100%', maxWidth: width }}>
    {children}
  </div>
);

const CreateAccount = () => {
  const [name, setName] = React.useState('Priya Nair');
  const [email, setEmail] = React.useState('priya.nair@northwind');
  const [password, setPassword] = React.useState('');
  return (
    <Form>
      <InputField label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
      <InputField
        label="Work email"
        type="email"
        clearable
        error={/\.\w+$/.test(email) ? undefined : 'Add the ending, for example .com'}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onClear={() => setEmail('')}
      />
      <SlotInput
        label="Password"
        type="password"
        placeholder="Enter a password"
        hint="At least 12 characters."
        iconStart={<LockIcon />}
        iconEnd={<EyeIcon />}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </Form>
  );
};

const EnterCode = () => {
  const [code, setCode] = React.useState('48');
  return (
    <OtpInput
      type="1-separator"
      label="Verification code"
      hint="Sent to priya.nair@northwind.com"
      value={code}
      onChange={setCode}
    />
  );
};

const ContactDetails = () => {
  const [phone, setPhone] = React.useState('202-555-0142');
  const [zone, setZone] = React.useState<string>();
  return (
    <Form>
      <PhoneInput
        label="Phone"
        hint="We only call about deliveries."
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        onClear={() => setPhone('')}
      />
      <Dropdown label="Time zone" placeholder="Select a time zone" options={TIME_ZONES} value={zone} onChange={setZone} />
    </Form>
  );
};

const AssignWork = () => {
  const [person, setPerson] = React.useState('priya');
  const [tags, setTags] = React.useState(['Design', 'Research', 'Q2']);
  const [due, setDue] = React.useState<Date | undefined>(new Date(2027, 2, 14));
  return (
    <Form>
      <Dropdown label="Assignee" options={PEOPLE} value={person} onChange={setPerson} />
      <ChipInput label="Tags" values={tags} onValuesChange={setTags} />
      <DateInput label="Due date" selectedDate={due} onDateSelect={setDue} onClear={() => setDue(undefined)} />
    </Form>
  );
};

const ChoosePeriod = () => {
  const [start, setStart] = React.useState<Date | undefined>(new Date(2027, 2, 1));
  const [end, setEnd] = React.useState<Date | undefined>(new Date(2027, 2, 31));
  return (
    <Form>
      <DateRangeInput
        label="Billing period"
        hint="Invoices are grouped by month."
        startDate={start}
        endDate={end}
        onStartDateSelect={setStart}
        onEndDateSelect={setEnd}
        onStartClear={() => setStart(undefined)}
        onEndClear={() => setEnd(undefined)}
      />
    </Form>
  );
};

const WriteMessage = () => {
  const [message, setMessage] = React.useState(
    'Hi Tom, the March invoice still shows 12 seats. We went down to 9 on 1 March. Can you send a corrected one?',
  );
  return (
    <Form>
      <Textarea
        label="Message"
        hint="We reply within one working day."
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
    </Form>
  );
};

const SettingsInRows = () => {
  const [name, setName] = React.useState('Northwind');
  const [email, setEmail] = React.useState('billing@northwind.com');
  const [plan, setPlan] = React.useState('team-monthly');
  return (
    <Form width={640}>
      <FormField orientation="horizontal" label="Workspace name" htmlFor="settings-name">
        <InputField id="settings-name" value={name} onChange={(e) => setName(e.target.value)} />
      </FormField>
      <FormField orientation="horizontal" label="Billing email" htmlFor="settings-email">
        <InputField id="settings-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </FormField>
      <FormField orientation="horizontal" label="Plan" htmlFor="settings-plan">
        <Dropdown id="settings-plan" options={PLANS} value={plan} onChange={setPlan} />
      </FormField>
      <FormField orientation="horizontal" label="Workspace ID" htmlFor="settings-id" disabled>
        <InputField id="settings-id" value="nw-48213" readOnly disabled />
      </FormField>
    </Form>
  );
};

export const UseCases: Story = {
  args: { children: null },
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ width: 'calc(100vw - 2 * var(--dls-spacing-8))' }}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card type="outline" title="Create an account" description="Errors say how to fix the value. Hints say what is expected before typing.">
        <CreateAccount />
      </Card>
      <Card type="outline" title="Enter a code" description="Say where the code was sent.">
        <EnterCode />
      </Card>
      <Card type="outline" title="Contact details" description="Phone has its own country picker.">
        <ContactDetails />
      </Card>
      <Card type="outline" title="Assign work" description="Show people with an avatar and tags as chips.">
        <AssignWork />
      </Card>
      <Card type="outline" title="Choose a period" description="One label covers both dates.">
        <ChoosePeriod />
      </Card>
      <Card type="outline" title="Write a message" description="Use a text area when the answer is longer than one line.">
        <WriteMessage />
      </Card>
      <div style={{ gridColumn: '1 / -1' }}>
        <Card type="outline" title="Settings in rows" description="Horizontal layout for wide pages. Labels share one left edge.">
          <SettingsInRows />
        </Card>
      </div>
    </div>
  ),
};

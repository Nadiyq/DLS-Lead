import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { CreditCard as CreditCardIcon, Globe as GlobeIcon, MapPin as MapPinIcon, Search as SearchIcon } from 'lucide-react';
import { FormField } from './FormField';
import { Fit } from '../_helpers/StoryLayout';
import { Card } from '../card/Card';
import { ChipField } from '../chip-field/ChipField';
import { DateField } from '../date-field/DateField';
import { DateRangeField } from '../date-range-field/DateRangeField';
import { Dropdown } from '../dropdown/Dropdown';
import { OtpField } from '../otp-field/OtpField';
import { PasswordField } from '../password-field/PasswordField';
import { PhoneField } from '../phone-field/PhoneField';
import { SearchField } from '../search-field/SearchField';
import { SlotField } from '../slot-field/SlotField';
import { TextField } from '../text-field/TextField';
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
    children: <SlotField placeholder="Type..." />,
  },
};

// ---------------------------------------------------------------------------
// Vertical layout
// ---------------------------------------------------------------------------

export const Vertical: Story = {
  args: {
    label: 'Label',
    children: <SlotField placeholder="Type..." />,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 364 }}>
      <Section title="Label only">
        <FormField label="Email">
          <SlotField placeholder="you@example.com" />
        </FormField>
      </Section>
      <Section title="Label + hint">
        <FormField label="Email" hint="We will never share your email.">
          <SlotField placeholder="you@example.com" />
        </FormField>
      </Section>
      <Section title="Label + info icon">
        <FormField label="Password" showInfo hint="Must be at least 8 characters.">
          <SlotField placeholder="Enter password" />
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
    children: <SlotField placeholder="Type..." />,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 364 }}>
      <Section title="Label only">
        <FormField label="Email" orientation="horizontal">
          <SlotField placeholder="you@example.com" />
        </FormField>
      </Section>
      <Section title="Label + hint">
        <FormField label="Email" hint="Required" orientation="horizontal">
          <SlotField placeholder="you@example.com" />
        </FormField>
      </Section>
      <Section title="Label + info icon">
        <FormField label="Password" showInfo orientation="horizontal">
          <SlotField placeholder="Enter password" />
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
    children: <SlotField placeholder="Type..." />,
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 364 }}>
      <Section title="With icon input">
        <FormField label="Search" hint="Find anything.">
          <SlotField iconStart={<SearchIcon />} placeholder="Search..." />
        </FormField>
      </Section>
      <Section title="With slot input">
        <FormField label="Amount" hint="Enter value in USD.">
          <SlotField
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
    children: <SlotField placeholder="you@example.com" disabled />,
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
      <TextField label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
      <TextField
        label="Work email"
        type="email"
        clearable
        error={/\.\w+$/.test(email) ? undefined : 'Add the ending, for example .com'}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onClear={() => setEmail('')}
      />
      <PasswordField
        label="Password"
        placeholder="Enter a password"
        hint="At least 12 characters."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </Form>
  );
};

const EnterCode = () => {
  const [code, setCode] = React.useState('48');
  return (
    <OtpField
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
      <Fit steps={6}>
        <PhoneField
          label="Phone"
          hint="We only call about deliveries."
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onClear={() => setPhone('')}
        />
      </Fit>
      <Fit steps={6}>
        <Dropdown label="Time zone" placeholder="Select a time zone" options={TIME_ZONES} value={zone} onChange={setZone} />
      </Fit>
    </Form>
  );
};

const AssignWork = () => {
  const [person, setPerson] = React.useState('priya');
  const [tags, setTags] = React.useState(['Design', 'Research', 'Q2']);
  const [due, setDue] = React.useState<Date | undefined>(new Date(2027, 2, 14));
  return (
    <Form>
      <Fit steps={5}>
        <Dropdown label="Assignee" options={PEOPLE} value={person} onChange={setPerson} />
      </Fit>
      <ChipField label="Tags" values={tags} onValuesChange={setTags} />
      <Fit steps={5}>
        <DateField label="Due date" selectedDate={due} onDateSelect={setDue} onClear={() => setDue(undefined)} />
      </Fit>
    </Form>
  );
};

const ChoosePeriod = () => {
  const [start, setStart] = React.useState<Date | undefined>(new Date(2027, 2, 1));
  const [end, setEnd] = React.useState<Date | undefined>(new Date(2027, 2, 31));
  return (
    <Form>
      <DateRangeField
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
        <Fit steps={6}>
          <TextField id="settings-name" value={name} onChange={(e) => setName(e.target.value)} />
        </Fit>
      </FormField>
      <FormField orientation="horizontal" label="Billing email" htmlFor="settings-email">
        <Fit steps={6}>
          <TextField id="settings-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Fit>
      </FormField>
      <FormField orientation="horizontal" label="Plan" htmlFor="settings-plan">
        <Fit steps={6}>
          <Dropdown id="settings-plan" options={PLANS} value={plan} onChange={setPlan} />
        </Fit>
      </FormField>
      <FormField orientation="horizontal" label="Workspace ID" htmlFor="settings-id" disabled>
        <Fit steps={3}>
          <TextField id="settings-id" value="nw-48213" readOnly disabled />
        </Fit>
      </FormField>
    </Form>
  );
};

const PayAnInvoice = () => {
  const [card, setCard] = React.useState('4242 4242 4242 4242');
  const [expires, setExpires] = React.useState('02/27');
  const [code, setCode] = React.useState('');
  return (
    <Form>
      <Fit steps={6}>
        <SlotField label="Card number" iconStart={<CreditCardIcon />} value={card} onChange={(e) => setCard(e.target.value)} />
      </Fit>
      <Fit steps={3}>
        <TextField
          label="Expires"
          error={expires === '02/27' ? 'Card expired' : undefined}
          clearable
          value={expires}
          onChange={(e) => setExpires(e.target.value)}
          onClear={() => setExpires('')}
        />
      </Fit>
      <Fit steps={3}>
        <FormField label="Security code" hint="On the back" showInfo htmlFor="pay-code">
          <TextField id="pay-code" placeholder="123" value={code} onChange={(e) => setCode(e.target.value)} />
        </FormField>
      </Fit>
    </Form>
  );
};

const FixAWrongCode = () => {
  const [code, setCode] = React.useState('482913');
  const [backup, setBackup] = React.useState('71');
  return (
    <Form>
      <OtpField
        type="1-separator"
        label="Verification code"
        error={code === '482913' ? 'This code expired. Ask for a new one.' : undefined}
        value={code}
        onChange={setCode}
      />
      <OtpField type="spacing" label="Backup code" hint="One of the codes you saved at sign-up." value={backup} onChange={setBackup} />
    </Form>
  );
};

const ChangeThePassword = () => {
  const [current, setCurrent] = React.useState('old-password');
  const [next, setNext] = React.useState('harbour-lamp-42');
  const [repeat, setRepeat] = React.useState('harbour-lamp');
  return (
    <Form>
      <Fit steps={6}>
        <PasswordField label="Current password" value={current} onChange={(e) => setCurrent(e.target.value)} />
      </Fit>
      <Fit steps={6}>
        <FormField label="New password" hint="At least 12 characters." showInfo htmlFor="new-password">
          <PasswordField id="new-password" defaultVisible value={next} onChange={(e) => setNext(e.target.value)} />
        </FormField>
      </Fit>
      <Fit steps={6}>
        <PasswordField
          label="Repeat new password"
          error={repeat === next ? undefined : 'The passwords are different'}
          value={repeat}
          onChange={(e) => setRepeat(e.target.value)}
        />
      </Fit>
    </Form>
  );
};

const TOPICS = [
  { value: 'billing', label: 'Billing' },
  { value: 'access', label: 'Access' },
];

const ReportAProblem = () => {
  const [topic, setTopic] = React.useState('billing');
  const [text, setText] = React.useState('The March invoice shows 12 seats, we use 9.');
  return (
    <Form>
      <Fit steps={4}>
        <Dropdown label="Topic" options={TOPICS} value={topic} onChange={setTopic} />
      </Fit>
      <Textarea
        label="What happened"
        hint="Don't include card numbers."
        maxLength={280}
        showCount
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </Form>
  );
};

const ROLES = [
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
];

const InvitePeople = () => {
  const [query, setQuery] = React.useState('pri');
  const [people, setPeople] = React.useState(['Priya', 'Tom', 'Lena']);
  const [role, setRole] = React.useState<string>();
  return (
    <Form>
      <Fit steps={8}>
        <SearchField label="Find a person" value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} />
      </Fit>
      <ChipField
        label="Invited"
        error={people.length > 2 ? 'Your plan has 2 free seats' : undefined}
        values={people}
        onValuesChange={setPeople}
      />
      <Fit steps={4}>
        <FormField label="Role" hint="Change it any time" showInfo htmlFor="invite-role">
          <Dropdown id="invite-role" placeholder="Select a role" options={ROLES} value={role} onChange={setRole} />
        </FormField>
      </Fit>
    </Form>
  );
};

const VISIT_TIMES = [
  { value: '10', label: '10:00' },
  { value: '14', label: '14:00' },
];

const BookAVisit = () => {
  const [office, setOffice] = React.useState('12 Harbour Street, Lisbon');
  const [date, setDate] = React.useState<Date | undefined>(new Date(2027, 2, 14));
  const [time, setTime] = React.useState<string>();
  const closed = date?.getDay() === 0;
  return (
    <Form>
      <SlotField label="Office" iconStart={<MapPinIcon />} value={office} onChange={(e) => setOffice(e.target.value)} />
      <Fit steps={5}>
        <DateField
          label="Date"
          error={closed ? 'Closed on Sundays' : undefined}
          selectedDate={date}
          onDateSelect={setDate}
          onClear={() => setDate(undefined)}
        />
      </Fit>
      <Fit steps={4}>
        <Dropdown
          label="Time"
          placeholder={closed || !date ? 'Pick a date' : 'Pick a time'}
          disabled={closed || !date}
          options={VISIT_TIMES}
          value={time}
          onChange={setTime}
        />
      </Fit>
    </Form>
  );
};

const ProfileInRows = () => {
  const [name, setName] = React.useState('Priya Nair');
  const [phone, setPhone] = React.useState('202-555-0142');
  const [site, setSite] = React.useState('northwind');
  const [start, setStart] = React.useState<Date | undefined>(new Date(2027, 2, 1));
  const [end, setEnd] = React.useState<Date | undefined>(new Date(2027, 2, 5));
  const [about, setAbout] = React.useState('');
  return (
    <Form width={640}>
      <FormField orientation="horizontal" label="Display name" hint="Your team sees it" htmlFor="profile-name">
        <Fit steps={6}>
          <TextField id="profile-name" value={name} onChange={(e) => setName(e.target.value)} />
        </Fit>
      </FormField>
      <FormField orientation="horizontal" label="Phone" showInfo htmlFor="profile-phone">
        <Fit steps={6}>
          <PhoneField id="profile-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Fit>
      </FormField>
      <FormField orientation="horizontal" label="Website" htmlFor="profile-site">
        <Fit steps={7}>
          <SlotField
            id="profile-site"
            iconStart={<GlobeIcon />}
            error={/\.\w+$/.test(site) ? undefined : 'Add the ending, for example .com'}
            value={site}
            onChange={(e) => setSite(e.target.value)}
          />
        </Fit>
      </FormField>
      <FormField orientation="horizontal" label="Away" hint="Work is paused">
        <Fit steps={9}>
          <DateRangeField
            startDate={start}
            endDate={end}
            onStartDateSelect={setStart}
            onEndDateSelect={setEnd}
            onStartClear={() => setStart(undefined)}
            onEndClear={() => setEnd(undefined)}
          />
        </Fit>
      </FormField>
      <FormField orientation="horizontal" label="About you" htmlFor="profile-about">
        <Textarea id="profile-about" placeholder="A short introduction" value={about} onChange={(e) => setAbout(e.target.value)} />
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
      <Card variant="outline" title="Create an account" description="Errors say how to fix the value. Hints say what is expected before typing.">
        <CreateAccount />
      </Card>
      <Card variant="outline" title="Enter a code" description="Say where the code was sent.">
        <EnterCode />
      </Card>
      <Card variant="outline" title="Contact details" description="Phone has its own country picker.">
        <ContactDetails />
      </Card>
      <Card variant="outline" title="Assign work" description="Show people with an avatar and tags as chips.">
        <AssignWork />
      </Card>
      <Card variant="outline" title="Choose a period" description="One label covers both dates.">
        <ChoosePeriod />
      </Card>
      <Card variant="outline" title="Write a message" description="Use a text area when the answer is longer than one line.">
        <WriteMessage />
      </Card>
      <Card variant="outline" title="Pay an invoice" description="The info icon explains what a short label can't.">
        <PayAnInvoice />
      </Card>
      <Card variant="outline" title="Fix a wrong code" description="Keep the typed code, so people can compare it with the message.">
        <FixAWrongCode />
      </Card>
      <Card variant="outline" title="Change the password" description="The hint gives the rule, the error says what is missing.">
        <ChangeThePassword />
      </Card>
      <Card variant="outline" title="Report a problem" description="The counter shows how much space is left.">
        <ReportAProblem />
      </Card>
      <Card variant="outline" title="Invite people" description="Search first, then collect the names as chips.">
        <InvitePeople />
      </Card>
      <Card variant="outline" title="Book a visit" description="A field that depends on another one stays disabled until then.">
        <BookAVisit />
      </Card>
      <div style={{ gridColumn: '1 / -1' }}>
        <Card variant="outline" title="Settings in rows" description="Horizontal layout for wide pages. Labels share one left edge.">
          <SettingsInRows />
        </Card>
      </div>
      <div style={{ gridColumn: '1 / -1' }}>
        <Card variant="outline" title="Profile in rows" description="A hint stays under its label, an error under its field.">
          <ProfileInRows />
        </Card>
      </div>
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import {
  AtSign as AtSignIcon,
  Check as CheckIcon,
  CreditCard as CreditCardIcon,
  Loader as LoaderIcon,
  Lock as LockIcon,
  Mail as MailIcon,
  MapPin as MapPinIcon,
} from 'lucide-react';
import { Fit } from '../_helpers/StoryLayout';
import { Card } from '../card/Card';
import { ChipField } from '../chip-field/ChipField';
import { DateField } from '../date-field/DateField';
import { DateRangeField } from '../date-range-field/DateRangeField';
import { DropdownAutocomplete, type DropdownAutocompleteProps } from '../dropdown-autocomplete/DropdownAutocomplete';
import { OtpField, type OtpFieldProps } from '../otp-field/OtpField';
import { PasswordField, type PasswordFieldProps } from '../password-field/PasswordField';
import { PhoneField, type PhoneFieldProps } from '../phone-field/PhoneField';
import { SearchField, type SearchFieldProps } from '../search-field/SearchField';
import { SlotField, type SlotFieldProps } from '../slot-field/SlotField';
import { Spinner } from '../spinner/Spinner';
import { Text } from '../text/Text';
import { TextField, type TextFieldProps } from '../text-field/TextField';
import { Textarea, type TextareaProps } from '../textarea/Textarea';

const meta = {
  title: 'Components/Fields',
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Fields that keep their own value, so every example can be edited
// ---------------------------------------------------------------------------

function useText(initial: unknown) {
  const [value, setValue] = React.useState(String(initial ?? ''));
  return {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValue(e.target.value),
    onClear: () => setValue(''),
  };
}

const OneLine = ({ value, ...props }: TextFieldProps) => <TextField {...props} {...useText(value)} />;
const Slot = ({ value, ...props }: SlotFieldProps) => <SlotField {...props} {...useText(value)} />;
const Password = ({ value, ...props }: PasswordFieldProps) => <PasswordField {...props} {...useText(value)} />;
const Phone = ({ value, ...props }: PhoneFieldProps) => <PhoneField {...props} {...useText(value)} />;
const Search = ({ value, ...props }: SearchFieldProps) => <SearchField {...props} {...useText(value)} />;
const LongText = ({ value, ...props }: TextareaProps) => <Textarea {...props} {...useText(value)} />;

const Choice = ({ value: initial, ...props }: DropdownAutocompleteProps) => {
  const [value, setValue] = React.useState(initial);
  return <DropdownAutocomplete {...props} value={value} onChange={setValue} />;
};

const Tags = ({ initial = [], ...props }: { initial?: string[]; error?: string; placeholder?: string; disabled?: boolean; 'aria-label': string }) => {
  const [values, setValues] = React.useState(initial);
  return <ChipField {...props} values={values} onValuesChange={setValues} />;
};

const Day = ({ initial, ...props }: { initial?: Date; error?: string; disabled?: boolean; min?: Date }) => {
  const [date, setDate] = React.useState(initial);
  return <DateField {...props} selectedDate={date} onDateSelect={setDate} onClear={() => setDate(undefined)} />;
};

const Period = ({ from, to }: { from?: Date; to?: Date }) => {
  const [start, setStart] = React.useState(from);
  const [end, setEnd] = React.useState(to);
  return (
    <DateRangeField
      startDate={start}
      endDate={end}
      onStartDateSelect={setStart}
      onEndDateSelect={setEnd}
      onStartClear={() => setStart(undefined)}
      onEndClear={() => setEnd(undefined)}
    />
  );
};

const Code = ({ value: initial = '', ...props }: OtpFieldProps) => {
  const [value, setValue] = React.useState(initial);
  return <OtpField {...props} value={value} onChange={setValue} />;
};

// ---------------------------------------------------------------------------
// Data and layout
// ---------------------------------------------------------------------------

const TIME_ZONES = [
  { value: 'lisbon', label: 'Lisbon (GMT+0)' },
  { value: 'kyiv', label: 'Kyiv (GMT+2)' },
  { value: 'athens', label: 'Athens (GMT+2)' },
];
const PEOPLE = [
  { value: 'priya', label: 'Priya Nair', avatarSrc: 'https://i.pravatar.cc/300?img=5' },
  { value: 'tom', label: 'Tom Becker', avatarInitials: 'TB' },
];
const CHANNELS = [
  { value: 'email', label: 'Email', icon: <AtSignIcon /> },
  { value: 'post', label: 'Post', icon: <MailIcon /> },
];
const PLANS = [
  { value: 'free', label: 'Free' },
  { value: 'team', label: 'Team' },
];
const UKRAINE = { code: 'UA', dialCode: '+380', flag: '🇺🇦', name: 'Ukraine' };

const Example = ({ title, description, children }: { title: string; description: string; children: React.ReactNode }) => (
  <Card type="outline" title={title} description={description}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', width: '100%', maxWidth: 364 }}>{children}</div>
  </Card>
);

/** The same examples as in the Figma playground of the fields. */
export const UseCases: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: 'calc(100vw - 2 * var(--dls-spacing-8))' }}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Example title="Text" description="One short answer. The error says how to fix the value.">
        <Fit steps={6}>
          <OneLine aria-label="Company name" placeholder="Company name" />
        </Fit>
        <Fit steps={6}>
          <OneLine aria-label="Company name, filled" value="Northwind Traders" />
        </Fit>
        <Fit steps={6}>
          <OneLine aria-label="Company name, error" clearable value="northwind@" error="Use letters and numbers only" />
        </Fit>
        <Fit steps={3}>
          <OneLine aria-label="Workspace ID" disabled value="nw-48213" />
        </Fit>
      </Example>
      <Example title="Amounts and units" description="Put the currency or the unit in a slot, so people type only the number.">
        <Fit steps={4}>
          <Slot aria-label="Amount in dollars" slotLeft={<Text description="$" />} slotRight={<Text description="USD" />} value="200" />
        </Fit>
        <Fit steps={4}>
          <Slot aria-label="Amount in euros" slotLeft={<Text description="€" />} slotRight={<Text description="EUR" />} value="1,250.00" />
        </Fit>
        <Fit steps={3}>
          <Slot aria-label="Weight" slotRight={<Text description="kg" />} value="72.5" />
        </Fit>
        <Slot aria-label="Website" slotLeft={<Text description="https://" />} value="northwind.com/careers" />
      </Example>
      <Example title="Saving and checking" description="Show that the value is being checked, saved or refused.">
        <Fit steps={5}>
          <Slot aria-label="Processing" slotRight={<Spinner size="20" />} value="Processing..." />
        </Fit>
        <Fit steps={5}>
          <Slot aria-label="Saving" iconStart={<LoaderIcon />} value="Saving..." />
        </Fit>
        <Fit steps={5}>
          <Slot aria-label="Saved" iconEnd={<CheckIcon />} value="Saved" />
        </Fit>
        <Fit steps={6}>
          <Slot aria-label="Card number" clearable value="4242 4242 4242" error="Card number is too short" />
        </Fit>
      </Example>
      <Example title="Icons in fields" description="An icon at the start says what kind of value is expected.">
        <Slot aria-label="Work email" iconStart={<MailIcon />} placeholder="Work email" />
        <Fit steps={6}>
          <Slot aria-label="Card number" iconStart={<CreditCardIcon />} value="4242 42" />
        </Fit>
        <Slot aria-label="Address" iconStart={<MapPinIcon />} value="12 Harbour Street, Lisbon" />
        <Fit steps={6}>
          <Slot aria-label="Domain" iconStart={<LockIcon />} disabled value="Managed by your admin" />
        </Fit>
      </Example>
      <Example title="Password" description="Hidden at first. The eye shows what was typed.">
        <Fit steps={6}>
          <Password aria-label="New password" placeholder="Enter a password" />
        </Fit>
        <Fit steps={6}>
          <Password aria-label="Password, hidden" value="harbour-lamp-42" />
        </Fit>
        <Fit steps={6}>
          <Password aria-label="Password, shown" defaultVisible value="harbour-lamp-42" />
        </Fit>
        <Fit steps={6}>
          <Password aria-label="Password, error" clearable value="harbour" error="Use at least 12 characters" />
        </Fit>
        <Fit steps={6}>
          <Password aria-label="Password, disabled" disabled value="harbour-lamp-42" />
        </Fit>
      </Example>
      <Example title="Phone" description="The country sets the code and the number format.">
        <Fit steps={6}>
          <Phone aria-label="Phone" placeholder="202-555-0100" />
        </Fit>
        <Fit steps={6}>
          <Phone aria-label="Phone, filled" value="202-555-0142" />
        </Fit>
        <Fit steps={6}>
          <Phone aria-label="Phone in Ukraine" country={UKRAINE} value="44 555 0142" />
        </Fit>
        <Fit steps={6}>
          <Phone aria-label="Phone, error" value="202-55" error="Add the last 5 digits" />
        </Fit>
        <Fit steps={6}>
          <Phone aria-label="Phone, disabled" disabled value="202-555-0142" />
        </Fit>
      </Example>
      <Example title="Search" description="Say in the placeholder what can be found.">
        <Fit steps={6}>
          <Search aria-label="Search invoices" placeholder="Search invoices" />
        </Fit>
        <Fit steps={6}>
          <Search aria-label="Search invoices, filled" value="Invoice 2041" />
        </Fit>
        <Fit steps={6}>
          <Search aria-label="Search archive" placeholder="Search archive" disabled />
        </Fit>
      </Example>
      <Example title="Choose one" description="Add an avatar for people and an icon for types.">
        <Fit steps={6}>
          <Choice aria-label="Time zone" placeholder="Select a time zone" options={TIME_ZONES} />
        </Fit>
        <Fit steps={6}>
          <Choice aria-label="Time zone, filled" options={TIME_ZONES} value="kyiv" />
        </Fit>
        <Fit steps={5}>
          <Choice aria-label="Assignee" options={PEOPLE} value="priya" />
        </Fit>
        <Fit steps={4}>
          <Choice aria-label="Channel" options={CHANNELS} value="email" />
        </Fit>
        <Fit steps={4}>
          <Choice aria-label="Plan" options={PLANS} value="free" error="Up to 3 people" />
        </Fit>
        <Fit steps={6}>
          <Choice aria-label="Project" options={[]} placeholder="Select a team first" disabled />
        </Fit>
      </Example>
      <Example title="Tags" description="Several values in one field, each one can be removed.">
        <Tags aria-label="Tags" placeholder="Add tags" />
        <Tags aria-label="Tags, filled" initial={['Design', 'Research', 'Q2']} />
        <Tags aria-label="Tags, error" initial={['Bug', 'Urgent', 'Q3']} error="Remove one, 2 tags at most" />
        <Tags aria-label="Tags, disabled" initial={['Archived', 'Q1']} disabled />
      </Example>
      <Example title="Dates" description="The error names the first date that works.">
        <Fit steps={5}>
          <Day />
        </Fit>
        <Fit steps={5}>
          <Day initial={new Date(1990, 0, 1)} />
        </Fit>
        <Fit steps={5}>
          <Day initial={new Date(2027, 2, 1)} min={new Date(2027, 2, 15)} error="Use 15 Mar or later" />
        </Fit>
        <Fit steps={5}>
          <Day initial={new Date(2027, 2, 31)} disabled />
        </Fit>
      </Example>
      <Example title="Period" description="The calendar opens under the date that is being chosen.">
        <Period from={new Date(2027, 2, 1)} to={new Date(2027, 2, 31)} />
        <Period from={new Date(2026, 5, 25)} />
      </Example>
      <Example title="One-time codes" description="Joined, separate, or split into groups, the way the code is written in the message.">
        <Code type="no-spacing" />
        <Code type="spacing" />
        <Code type="2-separator" value="11" />
        <Code type="1-separator" value="11" />
      </Example>
      <Example title="Code states" description="A wrong code marks every slot.">
        <Code type="1-separator" value="48" />
        <Code type="1-separator" value="482913" />
        <Code type="1-separator" value="482913" error="This code expired" />
        <Code type="1-separator" disabled />
      </Example>
      <Example title="Longer text" description="The footer counts characters and can hold a send button.">
        <LongText aria-label="Reply" placeholder="Write a reply" maxLength={280} showCount showUsedPercent onSend={() => {}} />
        <LongText aria-label="Reply, filled" value="We went down to 9 seats on 1 March. Can you send a corrected invoice?" />
        <LongText
          aria-label="Reply, error"
          value="Hi Tom, the March invoice still shows 12 seats…"
          error="Add the invoice number"
        />
      </Example>
      <div style={{ gridColumn: '1 / -1' }}>
        <Card type="outline" title="Add a payment" description="Different fields in one row share the same height and gap.">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--dls-spacing-2)' }}>
            <Fit steps={5}>
              <Choice aria-label="Receiver" options={PEOPLE} value="priya" />
            </Fit>
            <Fit steps={4}>
              <Slot aria-label="Amount" slotLeft={<Text description="€" />} slotRight={<Text description="EUR" />} value="1,250.00" />
            </Fit>
            <Fit steps={5}>
              <Day initial={new Date(2027, 2, 14)} />
            </Fit>
            <Fit steps={8}>
              <OneLine aria-label="Note" placeholder="Note for the receiver" />
            </Fit>
          </div>
        </Card>
      </div>
    </div>
  ),
};

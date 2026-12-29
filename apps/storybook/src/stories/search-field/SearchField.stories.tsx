import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { SearchField } from './SearchField';
import { Fit } from '../_helpers/StoryLayout';
import { Card } from '../card/Card';
import { DateRangeField } from '../date-range-field/DateRangeField';
import { DropdownAutocomplete } from '../dropdown-autocomplete/DropdownAutocomplete';

const meta = {
  title: 'Components/SearchField',
  component: SearchField,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 364 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    placeholder: 'Search',
  },
} satisfies Meta<typeof SearchField>;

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
    placeholder: 'Search',
  },
};

// ---------------------------------------------------------------------------
// All states
// ---------------------------------------------------------------------------

export const AllStates: Story = {
  args: { placeholder: 'Search' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 364 }}>
      <Section title="Normal (empty)">
        <SearchField placeholder="Search" />
      </Section>
      <Section title="Filled">
        <SearchField placeholder="Search" value="Item" readOnly />
      </Section>
      <Section title="Disabled">
        <SearchField placeholder="Search" disabled />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// With label
// ---------------------------------------------------------------------------

export const WithLabel: Story = {
  args: {
    label: 'Search users',
    placeholder: 'Search by name or email...',
  },
};

// ---------------------------------------------------------------------------
// Interactive
// ---------------------------------------------------------------------------

const InteractiveTemplate = () => {
  const [value, setValue] = useState('');
  return (
    <SearchField
      placeholder="Search..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onClear={() => setValue('')}
    />
  );
};

export const Interactive: Story = {
  args: { placeholder: 'Search' },
  render: () => <InteractiveTemplate />,
};

// ---------------------------------------------------------------------------
// Disabled
// ---------------------------------------------------------------------------

export const Disabled: Story = {
  args: {
    placeholder: 'Search',
    disabled: true,
  },
};

// ---------------------------------------------------------------------------
// Use case — the same example as in the Figma playground
// ---------------------------------------------------------------------------

const STATUSES = [
  { value: 'overdue', label: 'Overdue' },
  { value: 'paid', label: 'Paid' },
];
const OWNERS = [
  { value: 'priya', label: 'Priya Nair', avatarSrc: 'https://i.pravatar.cc/300?img=5' },
  { value: 'tom', label: 'Tom Becker', avatarInitials: 'TB' },
];

const FilterAListTemplate = () => {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<string | undefined>('overdue');
  const [owner, setOwner] = useState<string | undefined>('priya');
  const [start, setStart] = useState<Date | undefined>(new Date(2027, 2, 1));
  const [end, setEnd] = useState<Date | undefined>(new Date(2027, 2, 31));
  return (
    <Card
      variant="outline"
      title="Filter a list"
      description="In a toolbar the fields need no label, because the placeholder and the value say what they are."
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--dls-spacing-2)' }}>
        <Fit steps={8}>
          <SearchField
            aria-label="Search invoices"
            placeholder="Search invoices"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery('')}
          />
        </Fit>
        <Fit steps={4}>
          <DropdownAutocomplete aria-label="Status" placeholder="Status" options={STATUSES} value={status} onChange={setStatus} />
        </Fit>
        <Fit steps={5}>
          <DropdownAutocomplete aria-label="Owner" placeholder="Owner" options={OWNERS} value={owner} onChange={setOwner} />
        </Fit>
        <div style={{ width: 'calc(var(--dls-spacing-10) * 10)', maxWidth: '100%' }}>
          <DateRangeField
            startDate={start}
            endDate={end}
            onStartDateSelect={setStart}
            onEndDateSelect={setEnd}
            onStartClear={() => setStart(undefined)}
            onEndClear={() => setEnd(undefined)}
          />
        </div>
      </div>
    </Card>
  );
};

export const FilterAList: Story = {
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ width: 'calc(100vw - 2 * var(--dls-spacing-8))' }}>
        <Story />
      </div>
    ),
  ],
  render: () => <FilterAListTemplate />,
};

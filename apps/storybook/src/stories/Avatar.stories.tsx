import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, fn, userEvent } from 'storybook/test';
import { Avatar, UserIcon } from './Avatar';
import type { AvatarSize } from './Avatar';
import { AvatarStack } from './AvatarStack';
import { Card } from './card/Card';
import { Text } from './text/Text';
import { Section } from './_helpers/StoryLayout';

const SIZES: AvatarSize[] = ['144', '88', '80', '72', '48', '40', '32', '28', '24', '20', '18'];

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: SIZES,
    },
    circle: { control: 'boolean' },
    src: { control: 'text' },
    initials: { control: 'text' },
    dot: { control: 'boolean' },
  },
  args: {
    size: '48',
    initials: 'AB',
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const SizeLabel = ({ size, children }: { size: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--dls-spacing-1-5)' }}>
    {children}
    <span style={{
      fontSize: 10,
      color: 'var(--dls-color-text-secondary)',
      fontFamily: 'var(--dls-font-family)',
    }}>
      {size}
    </span>
  </div>
);

const SAMPLE_IMAGE = 'https://i.pravatar.cc/300?img=12';

// ---------------------------------------------------------------------------
// Figma matrix
// ---------------------------------------------------------------------------

export const FigmaMatrix: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(6, minmax(72px, 1fr))',
        gap: 'var(--dls-spacing-6)',
        alignItems: 'center',
      }}
    >
      {SIZES.map((size) => (
        <React.Fragment key={size}>
          <Avatar size={size} src={SAMPLE_IMAGE} alt="User" />
          <Avatar size={size} initials="AB" />
          <Avatar size={size} icon={<UserIcon />} />
          <Avatar size={size} src={SAMPLE_IMAGE} alt="User" circle />
          <Avatar size={size} initials="AB" circle />
          <Avatar size={size} icon={<UserIcon />} circle />
        </React.Fragment>
      ))}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    size: '48',
    initials: 'AB',
  },
};

// ---------------------------------------------------------------------------
// All sizes — Initials (square)
// ---------------------------------------------------------------------------

export const AllSizesInitials: Story = {
  render: () => (
    <Section layout="wrap" title="All Sizes — Initials (Square)">
      {SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <Avatar size={size} initials="AB" />
        </SizeLabel>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// All sizes — Initials (circle)
// ---------------------------------------------------------------------------

export const AllSizesInitialsCircle: Story = {
  render: () => (
    <Section layout="wrap" title="All Sizes — Initials (Circle)">
      {SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <Avatar size={size} initials="AB" circle />
        </SizeLabel>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// All sizes — Icon (square)
// ---------------------------------------------------------------------------

export const AllSizesIcon: Story = {
  render: () => (
    <Section layout="wrap" title="All Sizes — Icon (Square)">
      {SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <Avatar size={size} icon={<UserIcon />} />
        </SizeLabel>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// All sizes — Icon (circle)
// ---------------------------------------------------------------------------

export const AllSizesIconCircle: Story = {
  render: () => (
    <Section layout="wrap" title="All Sizes — Icon (Circle)">
      {SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <Avatar size={size} icon={<UserIcon />} circle />
        </SizeLabel>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// All sizes — Image (square)
// ---------------------------------------------------------------------------

export const AllSizesImage: Story = {
  render: () => (
    <Section layout="wrap" title="All Sizes — Image (Square)">
      {SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <Avatar size={size} src={SAMPLE_IMAGE} alt="User" />
        </SizeLabel>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// All sizes — Image (circle)
// ---------------------------------------------------------------------------

export const AllSizesImageCircle: Story = {
  render: () => (
    <Section layout="wrap" title="All Sizes — Image (Circle)">
      {SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <Avatar size={size} src={SAMPLE_IMAGE} alt="User" circle />
        </SizeLabel>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// With status dot
// ---------------------------------------------------------------------------

export const WithDot: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-8)' }}>
      <Section layout="wrap" title="Dot — Initials (Square)">
        {SIZES.map((size) => (
          <SizeLabel key={size} size={size}>
            <Avatar size={size} initials="AB" dot />
          </SizeLabel>
        ))}
      </Section>
      <Section layout="wrap" title="Dot — Image (Circle)">
        {SIZES.map((size) => (
          <SizeLabel key={size} size={size}>
            <Avatar size={size} src={SAMPLE_IMAGE} alt="User" circle dot />
          </SizeLabel>
        ))}
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Content types comparison (single size)
// ---------------------------------------------------------------------------

export const ContentTypes: Story = {
  render: () => (
    <Section layout="wrap" title="Content Types — Size 80">
      <SizeLabel size="Image">
        <Avatar size="80" src={SAMPLE_IMAGE} alt="User" />
      </SizeLabel>
      <SizeLabel size="Initials">
        <Avatar size="80" initials="JD" />
      </SizeLabel>
      <SizeLabel size="Icon">
        <Avatar size="80" icon={<UserIcon />} />
      </SizeLabel>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Shape comparison
// ---------------------------------------------------------------------------

export const ShapeComparison: Story = {
  render: () => (
    <Section layout="wrap" title="Square vs Circle — Size 72">
      <SizeLabel size="Square">
        <Avatar size="72" initials="AB" />
      </SizeLabel>
      <SizeLabel size="Circle">
        <Avatar size="72" initials="AB" circle />
      </SizeLabel>
      <SizeLabel size="Square + Dot">
        <Avatar size="72" initials="AB" dot />
      </SizeLabel>
      <SizeLabel size="Circle + Dot">
        <Avatar size="72" initials="AB" circle dot />
      </SizeLabel>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Remove button (hover to reveal)
// ---------------------------------------------------------------------------

const STACK_SIZES: AvatarSize[] = ['88', '80', '72', '48', '40', '32', '28', '24', '20', '18'];

export const WithRemoveButton: Story = {
  args: {
    onRemove: fn(),
  },
  render: ({ onRemove }) => (
    <Section layout="wrap" title="Remove Button — Hover to reveal (Circle)">
      {STACK_SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <Avatar
            size={size}
            src={SAMPLE_IMAGE}
            alt="User"
            circle
            onRemove={onRemove}
          />
        </SizeLabel>
      ))}
    </Section>
  ),
  play: async ({ args, canvas }) => {
    const removeButtons = await canvas.findAllByRole('button', { name: 'Remove User' });

    removeButtons[0].focus();
    await expect(removeButtons[0]).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onRemove).toHaveBeenCalledTimes(1);
  },
};

// ---------------------------------------------------------------------------
// Use cases — the same content as the Figma playground
// ---------------------------------------------------------------------------

const photo = (id: number) => `https://i.pravatar.cc/300?img=${id}`;

const row: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 'var(--dls-spacing-3)', minWidth: 0 };

const Person = ({ title, description, align = 'center', children }: {
  title?: string;
  description: string;
  align?: 'center' | 'flex-start';
  children: React.ReactNode;
}) => (
  <div style={{ ...row, alignItems: align }}>
    {children}
    <Text title={title} description={description} />
  </div>
);

/** Rows that share one column, so everything in it starts on the same left edge. */
const Rows = ({ rows }: { rows: { title?: string; description: string; content: React.ReactNode }[] }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(var(--dls-spacing-20), max-content)', alignItems: 'center', gap: 'var(--dls-spacing-4)' }}>
    {rows.map(({ title, description, content }) => (
      <React.Fragment key={title ?? description}>
        <Text title={title} description={description} />
        <div style={{ display: 'flex' }}>{content}</div>
      </React.Fragment>
    ))}
  </div>
);

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  args: { onRemove: fn() },
  render: ({ onRemove }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="Person in a list" description="Photo first, initials without a photo, an icon when nobody is set.">
        <Person title="Olivia Hart" description="Product designer"><Avatar size="40" circle src={photo(47)} /></Person>
        <Person title="Marcus Lee" description="Finance lead"><Avatar size="40" circle initials="ML" /></Person>
        <Person title="Unassigned" description="No owner yet"><Avatar size="40" circle icon={<UserIcon />} /></Person>
      </Card>

      <Card variant="outline" title="Team on a project" description="Two faces and a count, however large the team is.">
        <Rows
          rows={[
            { title: 'Billing redesign', description: '22 members', content: <AvatarStack size="28" max={2} total={22}><Avatar src={photo(12)} /><Avatar src={photo(32)} /></AvatarStack> },
            { title: 'Mobile app', description: '7 members', content: <AvatarStack size="28" max={2} total={7}><Avatar src={photo(5)} /><Avatar src={photo(8)} /></AvatarStack> },
            { title: 'Help center', description: '2 members', content: <AvatarStack size="28"><Avatar src={photo(47)} /><Avatar src={photo(12)} /></AvatarStack> },
          ]}
        />
      </Card>

      <Card variant="outline" title="Assignee in a dense row" description="20 next to a single line of text.">
        <Rows
          rows={[
            { description: 'INV-1042', content: <Person description="Olivia Hart"><Avatar size="20" circle src={photo(47)} /></Person> },
            { description: 'INV-1043', content: <Person description="Marcus Lee"><Avatar size="20" circle initials="ML" /></Person> },
            { description: 'INV-1044', content: <Person description="Unassigned"><Avatar size="20" circle icon={<UserIcon />} /></Person> },
          ]}
        />
      </Card>

      <Card variant="outline" title="Online status" description="The dot repeats a status that is also written out.">
        <Person title="Daniel Reyes" description="Online"><Avatar size="40" circle src={photo(12)} dot /></Person>
        <Person title="Priya Nair" description="Away since 14:20"><Avatar size="40" circle initials="PN" /></Person>
      </Card>

      <Card variant="outline" title="Company or workspace" description="Square for organizations, circle for people.">
        <Person title="Northwind Traders" description="22 members"><Avatar size="40" initials="NT" /></Person>
        <Person title="Harbor Foods" description="8 members"><Avatar size="40" initials="HF" /></Person>
      </Card>

      <Card variant="outline" title="Remove someone" description="The close button shows on hover and on keyboard focus.">
        <div style={row}>
          <Avatar size="40" circle src={photo(47)} alt="Olivia Hart" onRemove={onRemove} />
          <Avatar size="40" circle src={photo(12)} alt="Daniel Reyes" onRemove={onRemove} />
          <Avatar size="40" circle initials="ML" onRemove={onRemove} />
        </div>
      </Card>

      <Card variant="outline" title="Profile header" description="88 for the one person the page is about.">
        <Person title="Olivia Hart" description="Product designer, Northwind Traders"><Avatar size="88" circle src={photo(47)} dot /></Person>
      </Card>

      <Card variant="outline" title="Comment" description="32, lined up with the first line of the text.">
        <Person align="flex-start" title="Daniel Reyes" description="The export now includes the totals row. Can you check the March invoice before we send it?">
          <Avatar size="32" circle src={photo(12)} />
        </Person>
      </Card>

      <Card variant="outline" title="Long name" description="The text wraps, the avatar keeps its size.">
        <Person title="Alexandria Konstantinopoulou-Weatherby, Regional Operations" description="alexandria.konstantinopoulou@northwindtraders.example">
          <Avatar size="40" circle initials="AK" />
        </Person>
      </Card>
    </div>
  ),
};

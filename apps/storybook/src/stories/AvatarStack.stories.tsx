import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, fn, userEvent } from 'storybook/test';
import { AvatarStack } from './AvatarStack';
import { Avatar, UserIcon } from './Avatar';
import type { AvatarStackSize, OverflowUser } from './AvatarStack';
import { Section } from './_helpers/StoryLayout';

const SIZES: AvatarStackSize[] = ['88', '80', '72', '48', '40', '32', '28', '24', '20', '18'];

const SAMPLE_IMAGES = [
  'https://i.pravatar.cc/300?img=12',
  'https://i.pravatar.cc/300?img=32',
  'https://i.pravatar.cc/300?img=47',
  'https://i.pravatar.cc/300?img=5',
  'https://i.pravatar.cc/300?img=8',
];

const meta = {
  title: 'Components/AvatarStack',
  component: AvatarStack,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: SIZES,
    },
    max: { control: 'number' },
    total: { control: 'number' },
  },
  args: {
    size: '48',
    children: undefined as unknown as React.ReactNode,
  },
} satisfies Meta<typeof AvatarStack>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const SizeLabel = ({ size, children }: { size: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--dls-spacing-2)' }}>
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

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  render: (args) => (
    <AvatarStack {...args}>
      <Avatar src={SAMPLE_IMAGES[0]} alt="User 1" />
      <Avatar src={SAMPLE_IMAGES[1]} alt="User 2" />
      <Avatar src={SAMPLE_IMAGES[2]} alt="User 3" />
    </AvatarStack>
  ),
};

// ---------------------------------------------------------------------------
// All sizes — 2 avatars
// ---------------------------------------------------------------------------

export const AllSizes: Story = {
  render: () => (
    <Section layout="wrap" innerGap={24} title="All Sizes — 2 Avatars">
      {SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <AvatarStack size={size}>
            <Avatar src={SAMPLE_IMAGES[0]} alt="User 1" />
            <Avatar src={SAMPLE_IMAGES[1]} alt="User 2" />
          </AvatarStack>
        </SizeLabel>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// With counter (+N overflow) — hover counter to see hidden users
// ---------------------------------------------------------------------------

const OVERFLOW_USERS: OverflowUser[] = [
  { name: 'Malik Roberson', secondaryText: 'malik@example.com', src: 'https://i.pravatar.cc/300?img=21' },
  { name: 'Kenton Jerde', secondaryText: 'kenton@example.com', src: 'https://i.pravatar.cc/300?img=33' },
  { name: 'Talia Kubiak', secondaryText: 'talia@example.com', initials: 'TK' },
  { name: 'Jayson Wintheiser', secondaryText: 'jayson@example.com', src: 'https://i.pravatar.cc/300?img=14' },
  { name: 'Shea Trantow', secondaryText: 'shea@example.com', src: 'https://i.pravatar.cc/300?img=9' },
];

// ---------------------------------------------------------------------------
// Figma matrix — 2 visible avatars + +20 counter
// ---------------------------------------------------------------------------

export const FigmaMatrix: Story = {
  render: () => (
    <Section layout="wrap" innerGap={24} title="Figma Matrix — 2 Avatars + Counter">
      {SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <AvatarStack size={size} max={2} total={22}>
            <Avatar src={SAMPLE_IMAGES[0]} alt="User 1" />
            <Avatar src={SAMPLE_IMAGES[1]} alt="User 2" />
            <Avatar src={SAMPLE_IMAGES[2]} alt="User 3" />
          </AvatarStack>
        </SizeLabel>
      ))}
    </Section>
  ),
};

export const WithCounter: Story = {
  render: () => {
    const [selected, setSelected] = React.useState(2);
    return (
      <Section layout="wrap" innerGap={24} title="With Counter (+N) — hover the badge">
        <AvatarStack
          size="48"
          max={2}
          total={7}
          overflowUsers={OVERFLOW_USERS}
          selectedIndex={selected}
          onOverflowUserClick={(_user, i) => setSelected(i)}
        >
          <Avatar src={SAMPLE_IMAGES[0]} alt="User 1" />
          <Avatar src={SAMPLE_IMAGES[1]} alt="User 2" />
          <Avatar src={SAMPLE_IMAGES[2]} alt="User 3" />
          <Avatar src={SAMPLE_IMAGES[3]} alt="User 4" />
        </AvatarStack>
      </Section>
    );
  },
};

export const AllSizesWithCounter: Story = {
  render: () => (
    <Section layout="wrap" innerGap={24} title="All Sizes — 2 Avatars + Counter">
      {SIZES.map((size) => (
        <SizeLabel key={size} size={size}>
          <AvatarStack size={size} max={2} total={22}>
            <Avatar src={SAMPLE_IMAGES[0]} alt="User 1" />
            <Avatar src={SAMPLE_IMAGES[1]} alt="User 2" />
            <Avatar src={SAMPLE_IMAGES[2]} alt="User 3" />
          </AvatarStack>
        </SizeLabel>
      ))}
    </Section>
  ),
};

export const CounterInteraction: Story = {
  args: {
    onCounterClick: fn(),
    onOverflowUserClick: fn(),
  },
  render: ({ onCounterClick, onOverflowUserClick }) => (
    <Section layout="wrap" innerGap={24} title="Counter Interaction">
      <AvatarStack
        size="48"
        max={2}
        total={7}
        overflowUsers={OVERFLOW_USERS}
        onCounterClick={onCounterClick}
        onOverflowUserClick={onOverflowUserClick}
      >
        <Avatar src={SAMPLE_IMAGES[0]} alt="User 1" />
        <Avatar src={SAMPLE_IMAGES[1]} alt="User 2" />
        <Avatar src={SAMPLE_IMAGES[2]} alt="User 3" />
        <Avatar src={SAMPLE_IMAGES[3]} alt="User 4" />
      </AvatarStack>
    </Section>
  ),
  play: async ({ args, canvas }) => {
    const counter = await canvas.findByRole('button', { name: '5 more users' });

    await userEvent.click(counter);
    await expect(counter).toHaveAttribute('aria-expanded', 'true');
    await expect(args.onCounterClick).toHaveBeenCalledTimes(1);

    const overflowUser = await canvas.findByRole('button', { name: /Malik Roberson/ });
    await userEvent.click(overflowUser);
    await expect(args.onOverflowUserClick).toHaveBeenCalledTimes(1);
  },
};

// ---------------------------------------------------------------------------
// Max visible (3 of 5, auto-counted)
// ---------------------------------------------------------------------------

export const MaxVisible: Story = {
  render: () => (
    <Section layout="wrap" innerGap={24} title="Max 3 of 5">
      <AvatarStack size="48" max={3}>
        <Avatar src={SAMPLE_IMAGES[0]} alt="User 1" />
        <Avatar src={SAMPLE_IMAGES[1]} alt="User 2" />
        <Avatar src={SAMPLE_IMAGES[2]} alt="User 3" />
        <Avatar src={SAMPLE_IMAGES[3]} alt="User 4" />
        <Avatar src={SAMPLE_IMAGES[4]} alt="User 5" />
      </AvatarStack>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// With initials
// ---------------------------------------------------------------------------

export const WithInitials: Story = {
  render: () => (
    <Section layout="wrap" innerGap={24} title="Initials Stack">
      <AvatarStack size="48">
        <Avatar initials="AB" />
        <Avatar initials="CD" />
        <Avatar initials="EF" />
      </AvatarStack>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// With icons
// ---------------------------------------------------------------------------

export const WithIcons: Story = {
  render: () => (
    <Section layout="wrap" innerGap={24} title="Icon Stack">
      <AvatarStack size="48">
        <Avatar icon={<UserIcon />} />
        <Avatar icon={<UserIcon />} />
        <Avatar icon={<UserIcon />} />
      </AvatarStack>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Mixed content
// ---------------------------------------------------------------------------

export const MixedContent: Story = {
  render: () => (
    <Section layout="wrap" innerGap={24} title="Mixed — Image + Initials + Counter">
      <AvatarStack size="72" max={3} total={12}>
        <Avatar src={SAMPLE_IMAGES[0]} alt="User 1" />
        <Avatar src={SAMPLE_IMAGES[1]} alt="User 2" />
        <Avatar initials="JD" />
        <Avatar initials="MK" />
      </AvatarStack>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Removable avatar — maps to Figma hovered state
// ---------------------------------------------------------------------------

export const WithRemovableAvatar: Story = {
  args: {
    onCounterClick: fn(),
  },
  render: ({ onCounterClick }) => (
    <Section layout="wrap" innerGap={24} title="Removable Avatar">
      <AvatarStack size="48" max={3} total={12} onCounterClick={onCounterClick}>
        <Avatar src={SAMPLE_IMAGES[0]} alt="User 1" />
        <Avatar src={SAMPLE_IMAGES[1]} alt="User 2" />
        <Avatar src={SAMPLE_IMAGES[2]} alt="User 3" onRemove={fn()} />
        <Avatar initials="MK" />
      </AvatarStack>
    </Section>
  ),
};

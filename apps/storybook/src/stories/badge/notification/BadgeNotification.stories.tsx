import type { Meta, StoryObj } from '@storybook/react-vite';
import { BadgeNotification } from './BadgeNotification';
import { Section, Row } from '../../_helpers/StoryLayout';

const SIZES = ['xs', 's', 'm', 'l'] as const;

const meta = {
  title: 'Components/Badge/Notification',
  component: BadgeNotification,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size:  { control: 'select', options: SIZES },
    value: { control: { type: 'number', min: 0, max: 999 } },
    max:   { control: { type: 'number', min: 1, max: 999 } },
  },
  args: {
    size: 'm',
    value: 2,
    max: 99,
  },
} satisfies Meta<typeof BadgeNotification>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Same matrix as the Figma set. `xs` is the default and shows a dot without a number. */
export const Sizes: Story = {
  render: () => (
    <Section title="Sizes">
      {SIZES.map((size) => (
        <Row key={size} label={size}>
          <BadgeNotification size={size} value={2} />
        </Row>
      ))}
    </Section>
  ),
};

export const Overflow: Story = {
  render: () => (
    <Section title="Grows with the number (max=99)">
      {(['s', 'm', 'l'] as const).map((size) => (
        <Row key={size} label={size}>
          {[1, 42, 100].map((value) => (
            <BadgeNotification key={value} size={size} value={value} />
          ))}
        </Row>
      ))}
    </Section>
  ),
};

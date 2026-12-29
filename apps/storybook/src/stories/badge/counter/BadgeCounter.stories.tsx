import type { Meta, StoryObj } from '@storybook/react-vite';
import { BadgeCounter } from './BadgeCounter';
import { Section, Row } from '../../_helpers/StoryLayout';

const INTENTS = ['neutral', 'primary', 'info', 'success', 'warning', 'danger'] as const;
const VARIANTS = ['filled', 'soft', 'ghost'] as const;

const meta = {
  title: 'Components/Badge/Counter',
  component: BadgeCounter,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    intent:  { control: 'select', options: INTENTS },
    value:   { control: { type: 'number', min: 0, max: 999 } },
    max:     { control: { type: 'number', min: 1, max: 999 } },
  },
  args: {
    variant: 'filled',
    intent: 'neutral',
    value: 5,
    max: 99,
  },
} satisfies Meta<typeof BadgeCounter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Same matrix as the Figma set. */
export const AllVariants: Story = {
  render: () => (
    <Section title="Variants and intents">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent}>
          {VARIANTS.map((variant) => (
            <BadgeCounter key={variant} variant={variant} intent={intent} value={8} />
          ))}
        </Row>
      ))}
    </Section>
  ),
};

export const Overflow: Story = {
  render: () => (
    <Section title="Overflow (max=99)">
      <Row label="danger">
        {[1, 42, 99, 100, 999].map((value) => (
          <BadgeCounter key={value} value={value} intent="danger" />
        ))}
      </Row>
    </Section>
  ),
};

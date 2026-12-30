import type { Meta, StoryObj } from '@storybook/react-vite';
import { CarouselArrow } from './CarouselArrow';

const meta = {
  title: 'Components/CarouselArrow',
  component: CarouselArrow,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof CarouselArrow>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    direction: 'right',
  },
};

// ---------------------------------------------------------------------------
// All directions
// ---------------------------------------------------------------------------

export const AllDirections: Story = {
  args: {
    direction: 'right',
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '32px 32px', gap: 'var(--dls-spacing-3)', justifyItems: 'center' }}>
      <div />
      <div />
      <CarouselArrow direction="left" />
      <CarouselArrow direction="right" />
      <CarouselArrow direction="up" />
      <CarouselArrow direction="down" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Disabled — all directions
// ---------------------------------------------------------------------------

export const Disabled: Story = {
  args: {
    direction: 'right',
  },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dls-spacing-3)', alignItems: 'center' }}>
      <CarouselArrow direction="left" disabled />
      <CarouselArrow direction="right" disabled />
      <CarouselArrow direction="up" disabled />
      <CarouselArrow direction="down" disabled />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Normal vs Disabled
// ---------------------------------------------------------------------------

export const NormalVsDisabled: Story = {
  args: {
    direction: 'right',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', alignItems: 'center' }}>
      <div style={{ display: 'flex', gap: 'var(--dls-spacing-3)' }}>
        <CarouselArrow direction="left" />
        <CarouselArrow direction="right" />
      </div>
      <div style={{ display: 'flex', gap: 'var(--dls-spacing-3)' }}>
        <CarouselArrow direction="left" disabled />
        <CarouselArrow direction="right" disabled />
      </div>
    </div>
  ),
};

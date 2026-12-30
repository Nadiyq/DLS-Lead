import type { Meta, StoryObj } from '@storybook/react-vite';
import { CarouselItem } from './CarouselItem';
import { PHOTOS } from './photos';

const meta = {
  title: 'Components/CarouselItem',
  component: CarouselItem,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof CarouselItem>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    width: 132,
    height: 132,
    children: <img {...PHOTOS.tree} />,
  },
};

// ---------------------------------------------------------------------------
// Various sizes
// ---------------------------------------------------------------------------

export const VariousSizes: Story = {
  args: {
    width: 132,
    height: 132,
    children: <img {...PHOTOS.tree} />,
  },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dls-spacing-4)', alignItems: 'end' }}>
      <CarouselItem width={100} height={100}>
        <img {...PHOTOS.leopard} />
      </CarouselItem>
      <CarouselItem width={132} height={132}>
        <img {...PHOTOS.tree} />
      </CarouselItem>
      <CarouselItem width={200} height={132}>
        <img {...PHOTOS.sea} />
      </CarouselItem>
    </div>
  ),
};

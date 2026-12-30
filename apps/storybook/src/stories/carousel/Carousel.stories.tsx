import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, waitFor } from 'storybook/test';
import { Carousel } from './Carousel';
import { CarouselItem } from './CarouselItem';
import { PHOTOS, type PhotoName } from './photos';
import { Bug as BugIcon, CalendarDays as CalendarDaysIcon, Rocket as RocketIcon, Users as UsersIcon } from 'lucide-react';
import { Actions } from '../actions/Actions';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Card } from '../card/Card';
import { Text } from '../text/Text';

const meta = {
  title: 'Components/Carousel',
  component: Carousel,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const NAMES: PhotoName[] = ['tree', 'car', 'leopard', 'astronaut', 'sea'];

const Slide = ({ photo, w = 132, h = 132 }: { photo: PhotoName; w?: number; h?: number }) => (
  <CarouselItem width={w} height={h}>
    <img {...PHOTOS[photo]} />
  </CarouselItem>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-3)' }}>
    <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600, fontFamily: 'var(--dls-font-family)', color: 'var(--dls-color-text-primary)' }}>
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
    orientation: 'horizontal',
    visibleItems: 1,
    showLabel: false,
    showDots: true,
    showArrows: true,
    children: NAMES.map(name => <Slide key={name} photo={name} />),
  },
};

// ---------------------------------------------------------------------------
// Horizontal — 1, 2, 3 visible items
// ---------------------------------------------------------------------------

export const HorizontalVariants: Story = {
  args: { children: [] },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-8)', alignItems: 'center' }}>
      <Section title="1 item visible">
        <Carousel aria-label="Horizontal, one photo" visibleItems={1}>
          {NAMES.map(name => (
            <Slide key={name} photo={name} />
          ))}
        </Carousel>
      </Section>
      <Section title="2 items visible">
        <Carousel aria-label="Horizontal, two photos" visibleItems={2}>
          {NAMES.map(name => (
            <Slide key={name} photo={name} />
          ))}
        </Carousel>
      </Section>
      <Section title="3 items visible">
        <Carousel aria-label="Horizontal, three photos" visibleItems={3}>
          {NAMES.map(name => (
            <Slide key={name} photo={name} />
          ))}
        </Carousel>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Vertical — 1, 2, 3 visible items
// ---------------------------------------------------------------------------

export const VerticalVariants: Story = {
  args: { children: [] },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dls-spacing-8)', alignItems: 'flex-start' }}>
      <Section title="1 item">
        <Carousel aria-label="Vertical, one photo" orientation="vertical" visibleItems={1}>
          {NAMES.map(name => (
            <Slide key={name} photo={name} w={284} />
          ))}
        </Carousel>
      </Section>
      <Section title="2 items">
        <Carousel aria-label="Vertical, two photos" orientation="vertical" visibleItems={2}>
          {NAMES.map(name => (
            <Slide key={name} photo={name} w={284} />
          ))}
        </Carousel>
      </Section>
      <Section title="3 items">
        <Carousel aria-label="Vertical, three photos" orientation="vertical" visibleItems={3}>
          {NAMES.map(name => (
            <Slide key={name} photo={name} w={284} />
          ))}
        </Carousel>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Interactive (controlled)
// ---------------------------------------------------------------------------

export const Interactive: Story = {
  args: { children: [] },
  render: () => {
    const [current, setCurrent] = React.useState(0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', alignItems: 'center' }}>
        <Carousel current={current} onSlideChange={setCurrent} visibleItems={2}>
          {NAMES.map(name => (
            <Slide key={name} photo={name} />
          ))}
        </Carousel>
        <span style={{ fontFamily: 'var(--dls-font-family)', fontSize: 13, color: 'var(--dls-color-text-secondary)' }}>
          Controlled: slide {current + 1}
        </span>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const gridOf = (min: number): React.CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))`,
  gap: 'var(--dls-spacing-10)',
});

const stack = (gap: 6 | 10): React.CSSProperties => ({
  display: 'flex',
  flexDirection: 'column',
  gap: `var(--dls-spacing-${gap})`,
});

const UseCase = ({ title, description, children }: { title: string; description: string; children: React.ReactNode }) => (
  <div style={stack(6)}>
    <Text size="s" title={title} description={description} />
    {children}
  </div>
);

const TEMPLATES = [
  { title: 'Sprint planning', description: 'Goals, tasks and owners for two weeks', badge: 'Popular', icon: <CalendarDaysIcon /> },
  { title: 'Bug triage', description: 'Reports sorted by impact and owner', badge: 'New', icon: <BugIcon /> },
  { title: 'Product launch', description: 'Every step from the first draft to release', badge: 'Popular', icon: <RocketIcon /> },
  { title: 'Team onboarding', description: 'A checklist for the first two weeks', badge: 'New', icon: <UsersIcon /> },
];

const CampaignPhotos = () => {
  const [current, setCurrent] = React.useState(11);
  return (
    <Carousel aria-label="Campaign photos" showLabel showDots={false} current={current} onSlideChange={setCurrent}>
      {Array.from({ length: 48 }, (_, i) => <Slide key={i} photo={NAMES[(i + 4) % NAMES.length]} />)}
    </Carousel>
  );
};

export const UseCases: Story = {
  args: { children: [] },
  parameters: { layout: 'padded' },
  render: () => (
    <div style={stack(10)}>
      <div style={gridOf(510)}>
        <UseCase title="One photo" description="With many slides, a count is easier to read than dots.">
          <CampaignPhotos />
        </UseCase>

        <UseCase title="Two photos" description="Dots are enough for a handful of slides.">
          <Carousel aria-label="Moodboard" visibleItems={2}>
            {(['leopard', 'tree', 'car', 'sea', 'city', 'astronaut'] as const).map(name => <Slide key={name} photo={name} />)}
          </Carousel>
        </UseCase>

        <UseCase title="Three photos" description="A gallery across the whole card.">
          <Carousel aria-label="Gallery" visibleItems={3}>
            {(['car', 'leopard', 'tree', 'sea', 'city', 'astronaut'] as const).map(name => <Slide key={name} photo={name} />)}
          </Carousel>
        </UseCase>

        <UseCase title="Vertical" description="Slides move up and down in a narrow column.">
          <Carousel aria-label="Mission photos" orientation="vertical">
            {(['astronaut', 'tree', 'sea', 'city', 'car'] as const).map(name => <Slide key={name} photo={name} w={284} />)}
          </Carousel>
        </UseCase>

        <UseCase title="Vertical, two photos" description="Two at a time, to compare them.">
          <Carousel aria-label="Cover options" orientation="vertical" visibleItems={2}>
            {(['astronaut', 'tree', 'sea', 'city', 'car'] as const).map(name => <Slide key={name} photo={name} w={284} />)}
          </Carousel>
        </UseCase>

        <UseCase title="Vertical, three photos" description="A tall list of previews next to a long text.">
          <Carousel aria-label="Article previews" orientation="vertical" visibleItems={3}>
            {(['sea', 'city', 'car', 'tree', 'astronaut'] as const).map(name => <Slide key={name} photo={name} w={284} />)}
          </Carousel>
        </UseCase>
      </div>

      <div style={gridOf(720)}>
        <UseCase title="Cards" description="Slides can hold cards too. Give all of them the same size.">
          <Carousel aria-label="Templates" visibleItems={2}>
            {TEMPLATES.map(({ title, description, badge, icon }) => (
              <div key={title} style={{ width: 300 }}>
                <Card
                  headerIcon={icon}
                  headerContent={<Badge variant="soft" intent="neutral">{badge}</Badge>}
                  title={title}
                  description={description}
                  footer={<Button variant="soft">Use template</Button>}
                />
              </div>
            ))}
          </Carousel>
        </UseCase>

        <UseCase title="In a listing" description="Photos on top, the details and the actions below.">
          <Carousel aria-label="Photos of Harbor View, apartment 14">
            {(['city', 'sea', 'tree'] as const).map(name => <Slide key={name} photo={name} w={284} />)}
          </Carousel>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--dls-spacing-4)' }}>
            <div style={{ flex: 1 }}>
              <Text size="s" title="Harbor View, apartment 14" description="2 bedrooms, 74 m², $1,850 a month" />
            </div>
            <Badge variant="soft" size="s" intent="success">Available</Badge>
            <div style={{ flex: 'none' }}>
              <Actions primaryAction={<Button>Book a visit</Button>} secondaryAction={<Button>Message</Button>} />
            </div>
          </div>
        </UseCase>
      </div>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Behaviour checks
// ---------------------------------------------------------------------------

export const LastPosition: Story = {
  name: 'Last position',
  args: { children: [], 'aria-label': 'Gallery' },
  render: args => (
    <Carousel {...args} visibleItems={3}>
      {NAMES.map(name => <Slide key={name} photo={name} />)}
    </Carousel>
  ),
  play: async ({ canvas, userEvent }) => {
    // Five slides with three visible have three positions, so three dots
    const dots = canvas.getAllByRole('tab');
    await expect(dots).toHaveLength(3);
    await userEvent.click(dots[2]);
    await expect(dots[2]).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('button', { name: 'Next slide' })).toBeDisabled();
    // Slides out of view are not reachable
    await expect(canvas.getAllByRole('group', { name: /^Slide/ }).filter(slide => !slide.inert)).toHaveLength(3);
  },
};

/** Moves one finger over the carousel. Returns whether the carousel took the touch from the page. */
const swipe = (viewport: Element, dx: number, dy: number) => {
  const touchAt = (x: number, y: number) => [new Touch({ identifier: 1, target: viewport, clientX: 100 + x, clientY: 100 + y })];
  const send = (type: string, touches: Touch[]) =>
    viewport.dispatchEvent(new TouchEvent(type, { touches, bubbles: true, cancelable: true }));
  send('touchstart', touchAt(0, 0));
  const taken = !send('touchmove', touchAt(dx, dy));
  send('touchend', []);
  return taken;
};

export const Swipe: Story = {
  args: { children: [] },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dls-spacing-8)' }}>
      <Carousel aria-label="Horizontal">
        {NAMES.map(name => <Slide key={name} photo={name} />)}
      </Carousel>
      <Carousel aria-label="Vertical" orientation="vertical">
        {NAMES.map(name => <Slide key={name} photo={name} />)}
      </Carousel>
    </div>
  ),
  play: async ({ canvas }) => {
    for (const name of ['Horizontal', 'Vertical']) {
      const carousel = canvas.getByRole('group', { name });
      const viewport = carousel.querySelector('.dls-carousel__viewport')!;
      const dots = [...carousel.querySelectorAll('[role="tab"]')];
      const move = (along: number, across = 0) =>
        name === 'Vertical' ? swipe(viewport, across, along) : swipe(viewport, along, across);

      // Before the first slide and across the carousel, the page gets the touch
      await expect(move(60)).toBe(false);
      await expect(move(10, 60)).toBe(false);
      await expect(dots[0]).toHaveAttribute('aria-selected', 'true');

      // Forward, then back
      await expect(move(-60)).toBe(true);
      await waitFor(() => expect(dots[1]).toHaveAttribute('aria-selected', 'true'));
      await expect(move(60)).toBe(true);
      await waitFor(() => expect(dots[0]).toHaveAttribute('aria-selected', 'true'));

      // Too short to change the slide
      await expect(move(-20)).toBe(true);
      await expect(dots[0]).toHaveAttribute('aria-selected', 'true');
    }
  },
};

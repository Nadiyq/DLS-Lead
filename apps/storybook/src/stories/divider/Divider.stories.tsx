import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import {
  Bold as BoldIcon,
  Ellipsis as MoreIcon,
  Italic as ItalicIcon,
  Link2 as LinkIcon,
  Underline as UnderlineIcon,
} from 'lucide-react';
import { Divider } from './Divider';
import { Button } from '../Button';
import { Text } from '../text/Text';
import { Toolbar } from '../toolbar/Toolbar';

const meta = {
  title: 'Components/Divider',
  component: Divider,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { orientation: 'horizontal', variant: 'default' },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ---------------------------------------------------------------------------
   Helpers
   --------------------------------------------------------------------------- */

const column = (gap: '1' | '3' | '4' | '6' | '10'): React.CSSProperties => ({
  display: 'flex',
  flexDirection: 'column',
  gap: `var(--dls-spacing-${gap})`,
});

const line = (gap: '2' | '3' | '6'): React.CSSProperties => ({
  display: 'flex',
  gap: `var(--dls-spacing-${gap})`,
});

const gridOf = (min: number): React.CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))`,
  gap: 'var(--dls-spacing-10)',
});

const filled: React.CSSProperties = {
  padding: 'var(--dls-spacing-4)',
  borderRadius: 'var(--dls-radius-component-card)',
  background: 'var(--dls-color-intent-neutral-base)',
};

interface CopyProps {
  size?: 's' | 'm';
  tone?: 'primary' | 'secondary' | 'on-filled';
  strong?: boolean;
  children: React.ReactNode;
}

const COPY_COLOR = {
  primary: 'var(--dls-color-text-primary)',
  secondary: 'var(--dls-color-text-secondary)',
  'on-filled': 'var(--dls-color-intent-neutral-on-base)',
};

const Copy = ({ size = 's', tone = 'primary', strong = false, children }: CopyProps) => (
  <span
    style={{
      fontFamily: 'var(--dls-font-family)',
      fontSize: `var(--dls-text-${size}-font-size)`,
      lineHeight: `var(--dls-text-${size}-line-height)`,
      fontWeight: strong ? 'var(--dls-font-weight-medium)' : 'var(--dls-font-weight-normal)',
      color: COPY_COLOR[tone],
    }}
  >
    {children}
  </span>
);

/* ---------------------------------------------------------------------------
   Playground
   --------------------------------------------------------------------------- */

export const Playground: Story = {
  render: args => (
    <div style={{ height: 'var(--dls-spacing-6)', display: 'flex', alignItems: 'center' }}>
      <Divider {...args} />
    </div>
  ),
};

/* ---------------------------------------------------------------------------
   Orientation and variant
   --------------------------------------------------------------------------- */

export const Horizontal: Story = {
  render: () => (
    <div style={column('3')}>
      <Copy tone="secondary">Content above</Copy>
      <Divider />
      <Copy tone="secondary">Content below</Copy>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={line('3')}>
      <Copy tone="secondary">Left</Copy>
      <Divider orientation="vertical" />
      <Copy tone="secondary">Right</Copy>
    </div>
  ),
};

/** `light` is for filled surfaces. Its color follows the theme. */
export const Light: Story = {
  render: () => (
    <div style={{ ...column('3'), ...filled }}>
      <Divider variant="light" />
      <div style={{ display: 'flex', height: 'var(--dls-spacing-6)' }}>
        <Divider variant="light" orientation="vertical" />
      </div>
    </div>
  ),
};

/* ---------------------------------------------------------------------------
   Use cases (same content as the Figma playground)
   --------------------------------------------------------------------------- */

const UseCase = ({ title, description, children }: { title: string; description: string; children: React.ReactNode }) => (
  <div style={column('6')}>
    <Text size="s" title={title} description={description} />
    {children}
  </div>
);

const SECTIONS = [
  { title: 'Profile', description: 'Your name, photo and job title.' },
  { title: 'Notifications', description: 'Emails about comments, mentions and invoices.' },
  { title: 'Security', description: 'Password, two-step sign-in and active devices.' },
];

const INVOICES = [
  { client: 'Northwind Traders', number: 'INV-2096', amount: '$1,240' },
  { client: 'Blue Harbor Studio', number: 'INV-2095', amount: '$860' },
  { client: 'Kestrel Logistics', number: 'INV-2094', amount: '$12,400' },
];

const NUMBERS = [
  { value: '$48,200', label: 'Revenue in May' },
  { value: '312', label: 'New customers' },
  { value: '2.4%', label: 'Churn' },
];

const COSTS = [
  { label: 'Team plan', amount: '$240' },
  { label: '3 extra seats', amount: '$36' },
  { label: 'Tax', amount: '$24' },
];

const FACTS = ['Mia Chen', '12 tasks', 'Due 14 March'];

const LINKS = ['Newsletter', 'RSS Feed', 'Contact'];

const spread: React.CSSProperties = { ...line('2'), alignItems: 'center', justifyContent: 'space-between' };

export const UseCases: Story = {
  render: () => (
    <div style={column('10')}>
      <div style={gridOf(520)}>
        <UseCase title="Between sections" description="Each section has its own heading. The line runs the full width.">
          <div style={column('4')}>
            {SECTIONS.map(({ title, description }, index) => (
              <React.Fragment key={title}>
                {index > 0 && <Divider />}
                <Text size="s" title={title} description={description} />
              </React.Fragment>
            ))}
          </div>
        </UseCase>

        <UseCase title="Between rows" description="Lines between the rows only, none above the first or below the last.">
          <div style={column('4')}>
            {INVOICES.map(({ client, number, amount }, index) => (
              <React.Fragment key={number}>
                {index > 0 && <Divider />}
                <div style={spread}>
                  <Text size="s" title={client} description={number} />
                  <Copy size="m">{amount}</Copy>
                </div>
              </React.Fragment>
            ))}
          </div>
        </UseCase>

        <UseCase title="In a toolbar" description="Vertical lines separate groups of tools: text style, link, more.">
          <div>
            <Toolbar>
              <Button variant="ghost" intent="neutral" size="m" iconOnly icon={<BoldIcon />} aria-label="Bold" />
              <Button variant="ghost" intent="neutral" size="m" iconOnly icon={<ItalicIcon />} aria-label="Italic" />
              <Button variant="ghost" intent="neutral" size="m" iconOnly icon={<UnderlineIcon />} aria-label="Underline" />
              <Divider orientation="vertical" />
              <Button variant="ghost" intent="neutral" size="m" iconOnly icon={<LinkIcon />} aria-label="Link" />
              <Divider orientation="vertical" />
              <Button variant="ghost" intent="neutral" size="m" iconOnly icon={<MoreIcon />} aria-label="More" />
            </Toolbar>
          </div>
        </UseCase>

        <UseCase title="Between key numbers" description="Vertical lines are as tall as the content next to them.">
          <div style={line('6')}>
            {NUMBERS.map(({ value, label }, index) => (
              <React.Fragment key={label}>
                {index > 0 && <Divider orientation="vertical" />}
                <div style={{ flex: 1 }}>
                  <Text size="s" title={value} description={label} />
                </div>
              </React.Fragment>
            ))}
          </div>
        </UseCase>
      </div>

      <div style={gridOf(300)}>
        <UseCase title="Above a total" description="One line before the sum.">
          <div style={column('3')}>
            {COSTS.map(({ label, amount }) => (
              <div key={label} style={spread}>
                <Copy size="m" tone="secondary">{label}</Copy>
                <Copy size="m" tone="secondary">{amount}</Copy>
              </div>
            ))}
            <Divider />
            <div style={spread}>
              <Copy size="m" strong>Total</Copy>
              <Copy size="m" strong>$300</Copy>
            </div>
          </div>
        </UseCase>

        <UseCase title="Between facts" description="Short facts about one thing, on one line.">
          <div style={column('1')}>
            <Copy size="m" strong>Website redesign</Copy>
            <div style={line('2')}>
              {FACTS.map((fact, index) => (
                <React.Fragment key={fact}>
                  {index > 0 && <Divider orientation="vertical" />}
                  <Copy tone="secondary">{fact}</Copy>
                </React.Fragment>
              ))}
            </div>
          </div>
        </UseCase>

        <UseCase title="On a filled surface" description="Use the light variant, so the line stays visible.">
          <div style={{ ...column('3'), ...filled }}>
            <Copy size="m" tone="on-filled" strong>Team plan</Copy>
            <Divider variant="light" />
            <div style={line('3')}>
              <Copy tone="on-filled">12 of 20 seats</Copy>
              <Divider variant="light" orientation="vertical" />
              <Copy tone="on-filled">40 GB used</Copy>
            </div>
          </div>
        </UseCase>

        <UseCase title="Links under a heading" description="Both directions together in a small card.">
          <div style={column('4')}>
            <Text size="m" title="Socials & More" description="Beloved by 86.47% of the web" />
            <Divider />
            <div style={line('2')}>
              {LINKS.map((link, index) => (
                <React.Fragment key={link}>
                  {index > 0 && <Divider orientation="vertical" />}
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <Copy size="m" strong>{link}</Copy>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </UseCase>
      </div>
    </div>
  ),
};

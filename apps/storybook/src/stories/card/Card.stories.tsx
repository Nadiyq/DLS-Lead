import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import {
  CreditCard as CreditCardIcon,
  FolderOpen as FolderOpenIcon,
  Folder as FolderIcon,
  Image as ImageIcon,
  ShieldCheck as ShieldCheckIcon,
} from 'lucide-react';
import { Card } from './Card';
import { Button } from '../Button';
import { Badge } from '../Badge';
import { Avatar } from '../Avatar';
import { Actions } from '../actions/Actions';
import { ProgressBar } from '../progress-bar/ProgressBar';
import { Switcher } from '../switcher/Switcher';
import { Text } from '../text/Text';
import { Section } from '../_helpers/StoryLayout';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

const cardDecorator = (Story: React.FC) => (
  <div style={{ width: 276 }}>
    <Story />
  </div>
);

export const Playground: Story = {
  decorators: [cardDecorator],
  args: {
    variant: 'outline',
    title: 'Title',
    description: 'Description',
    headerIcon: <FolderIcon />,
    headerContent: <Badge variant="soft" intent="neutral" size="m">Badge</Badge>,
    footer: <Button variant="outline" size="m">Button</Button>,
  },
};

// ---------------------------------------------------------------------------
// All variants
// ---------------------------------------------------------------------------

export const AllVariants: Story = {
  decorators: [cardDecorator],
  args: {
    title: 'Title',
    description: 'Description',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="Ghost (no background, no border)">
        <Card
          variant="ghost"
          headerIcon={<FolderIcon />}
          headerContent={<Badge variant="soft" intent="neutral" size="m">Badge</Badge>}
          title="Title"
          description="Description"
          footer={<Button variant="outline" size="m">Button</Button>}
        />
      </Section>
      <Section title="Outline (border only)">
        <Card
          variant="outline"
          headerIcon={<FolderIcon />}
          headerContent={<Badge variant="soft" intent="neutral" size="m">Badge</Badge>}
          title="Title"
          description="Description"
          footer={<Button variant="outline" size="m">Button</Button>}
        />
      </Section>
      <Section title="Soft (filled background + subtle border)">
        <Card
          variant="soft"
          headerIcon={<FolderIcon />}
          headerContent={<Badge variant="soft" intent="neutral" size="m">Badge</Badge>}
          title="Title"
          description="Description"
          footer={<Button variant="outline" size="m">Button</Button>}
        />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// With custom header content
// ---------------------------------------------------------------------------

export const WithHeaderContent: Story = {
  decorators: [cardDecorator],
  args: {
    variant: 'outline',
    title: 'Title',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="Icon + Badge">
        <Card
          variant="outline"
          headerIcon={<FolderIcon />}
          headerContent={<Badge variant="soft" intent="neutral" size="m">Badge</Badge>}
          title="Title"
          description="Description"
          footer={<Button variant="outline" size="m">Button</Button>}
        />
      </Section>
      <Section title="Header content only (no icon)">
        <Card
          variant="outline"
          headerContent={<Badge variant="soft" intent="neutral" size="m">Badge</Badge>}
          title="Title"
          description="Description"
        />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Content variations (matching Figma node 6953:8809)
// ---------------------------------------------------------------------------

export const ContentVariations: Story = {
  args: {
    variant: 'outline',
    title: 'Title',
  },
  parameters: { layout: 'centered' },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--dls-spacing-6)', alignItems: 'flex-start' }}>
      {/* Card 1: outline — name + role footer */}
      <div style={{ width: 276, flexShrink: 0 }}>
        <Card
          variant="outline"
          headerIcon={<FolderIcon />}
          headerContent={<Badge variant="soft" intent="warning" size="m">In Progress</Badge>}
          title="AI learning platform"
          description="Learn at your own pace at any time"
          footer={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingTop: 'var(--dls-spacing-3)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-1)' }}>
                <span style={{ fontSize: 'var(--dls-text-m-font-size)', lineHeight: 'var(--dls-text-m-line-height)', fontWeight: 'var(--dls-font-weight-normal)', color: 'var(--dls-color-text-primary)', fontFamily: 'var(--dls-font-family)' }}>John Smith</span>
                <span style={{ fontSize: 'var(--dls-text-s-font-size)', lineHeight: 'var(--dls-text-s-line-height)', color: 'var(--dls-color-text-secondary)', fontFamily: 'var(--dls-font-family)' }}>Mentor</span>
              </div>
              <Avatar size="32" circle dot src="https://i.pravatar.cc/64?img=12" />
            </div>
          }
        />
      </div>

      {/* Card 2: muted — subtask count footer */}
      <div style={{ width: 276, flexShrink: 0 }}>
        <Card
          variant="soft"
          headerIcon={<FolderIcon />}
          headerContent={<Badge variant="outline" intent="success" size="m">Completed</Badge>}
          title="App design"
          description="Learn at your own pace at any time"
          footer={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingTop: 'var(--dls-spacing-3)' }}>
              <span style={{ fontSize: 'var(--dls-text-s-font-size)', lineHeight: 'var(--dls-text-s-line-height)', color: 'var(--dls-color-text-secondary)', fontFamily: 'var(--dls-font-family)' }}>5/12 subtasks</span>
              <Avatar size="32" circle dot src="https://i.pravatar.cc/64?img=5" />
            </div>
          }
        />
      </div>

      {/* Card 3: outline — image content + photo count */}
      <div style={{ width: 276, flexShrink: 0 }}>
        <Card
          variant="outline"
          headerIcon={<ImageIcon />}
          headerContent={<Badge variant="ghost" intent="success" size="m">Published</Badge>}
          title="Photo gallery"
          description="Share the album"
          footer={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingTop: 'var(--dls-spacing-3)' }}>
              <span style={{ fontSize: 'var(--dls-text-s-font-size)', lineHeight: 'var(--dls-text-s-line-height)', color: 'var(--dls-color-text-secondary)', fontFamily: 'var(--dls-font-family)' }}>120 photos</span>
              <Avatar size="32" circle dot src="https://i.pravatar.cc/64?img=8" />
            </div>
          }
        >
          <img
            src="https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=488&h=360&fit=crop"
            alt="Leopard"
            style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 'var(--dls-radius-m)', display: 'block' }}
          />
        </Card>
      </div>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// With footer actions
// ---------------------------------------------------------------------------

export const WithFooter: Story = {
  decorators: [cardDecorator],
  args: {
    variant: 'outline',
    title: 'Title',
    description: 'Description',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="Single action">
        <Card
          variant="outline"
          title="Title"
          description="Description"
          footer={<Button variant="outline" size="m">Button</Button>}
        />
      </Section>
      <Section title="Multiple actions">
        <Card
          variant="outline"
          title="Title"
          description="Description"
          footer={
            <>
              <Button variant="outline" size="m">Cancel</Button>
              <Button variant="filled" size="m">Confirm</Button>
            </>
          }
        />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Minimal
// ---------------------------------------------------------------------------

export const Minimal: Story = {
  decorators: [cardDecorator],
  args: {
    variant: 'outline',
    title: 'Just a title',
  },
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const UseCase = ({ title, description, children }: { title: string; description: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
    <Text size="s" title={title} description={description} />
    {children}
  </div>
);

const gridOf = (min: number): React.CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))`,
  gap: 'var(--dls-spacing-6)',
});

const PERSON_A = 'https://i.pravatar.cc/64?img=12';
const PERSON_B = 'https://i.pravatar.cc/64?img=8';

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-10)' }}>
      <UseCase title="Projects in a grid" description="Same parts in the same places, so the cards are easy to compare.">
        <div style={gridOf(276)}>
          <Card
            variant="outline"
            headerIcon={<FolderOpenIcon />}
            headerContent={<Badge variant="ghost" intent="warning" dot>In progress</Badge>}
            title="AI learning platform"
            description="Learn at your own pace at any time"
            footer={<Avatar size="32" circle src={PERSON_A} alt="Marcus Webb" />}
          />
          <Card
            variant="soft"
            headerIcon={<FolderOpenIcon />}
            headerContent={<Badge variant="ghost" intent="success" dot>Completed</Badge>}
            title="App design"
            description="Learn at your own pace at any time"
            footer={<Avatar size="32" circle src={PERSON_A} alt="Marcus Webb" />}
          />
          <Card
            variant="outline"
            headerIcon={<FolderOpenIcon />}
            headerContent={<Badge variant="ghost" intent="success" dot>Published</Badge>}
            title="Photo gallery"
            description="Share the album"
            footer={
              <>
                <Avatar size="32" circle src={PERSON_A} alt="Marcus Webb" />
                <Text size="s" description="120 photos" />
                <Avatar size="32" circle src={PERSON_B} alt="Daniel Reyes" />
              </>
            }
          />
        </div>
      </UseCase>

      <div style={gridOf(400)}>
        <UseCase title="One number" description="The number is the title. No header and no footer.">
          <Card variant="outline" title="$48,000" description="Monthly revenue, 75% of the $64,000 goal">
            <ProgressBar value={75} />
          </Card>
        </UseCase>

        <UseCase title="One object and its actions" description="What it is, its status, and what you can do with it.">
          <Card
            variant="outline"
            headerIcon={<CreditCardIcon />}
            headerContent={<Badge variant="soft" intent="success">Active</Badge>}
            title="Team plan"
            description="$24 per person each month, 12 people"
            footer={
              <Actions
                align="right"
                secondaryAction={<Button>View invoices</Button>}
                primaryAction={<Button>Change plan</Button>}
              />
            }
          />
        </UseCase>

        <UseCase title="Settings in the slot" description="Controls that belong together, under one title.">
          <Card variant="outline" title="Email notifications" description="Sent to nora@northwind.example">
            <Switcher checked label="Invoice is paid" />
            <Switcher checked label="Invoice is overdue" />
            <Switcher checked label="Weekly summary" />
          </Card>
        </UseCase>

        <UseCase title="Quiet, next to the main content" description="Soft for help and extra facts that should not compete.">
          <Card
            variant="soft"
            title="Need a hand with the import?"
            description="We can move your contacts for you. It takes about two days."
            footer={<Button variant="soft">Contact support</Button>}
          />
        </UseCase>

        <UseCase title="Long title and text" description="Both wrap, and the card grows with them.">
          <Card
            variant="outline"
            headerIcon={<ShieldCheckIcon />}
            headerContent={<Badge variant="soft" intent="warning">Due 31 March</Badge>}
            title="Quarterly security review for all connected workspaces"
            description="Check who still has access, remove people who left, and confirm that every admin signs in with a second factor."
            footer={<Button variant="soft">Start review</Button>}
          />
        </UseCase>

        <UseCase title="Without a border" description="Ghost for a place that already has its own edge, such as a panel.">
          <Card
            variant="ghost"
            title="Billing address"
            description="Northwind, 12 Harbour Street, Dublin, D02 X285"
            footer={<Button variant="soft">Edit address</Button>}
          />
        </UseCase>
      </div>
    </div>
  ),
};

const INVOICES = [
  { name: 'INV-2051', detail: 'Northwind, $1,200.00', status: 'Overdue', intent: 'danger' },
  { name: 'INV-2049', detail: 'Halden Logistics, $2,350.00', status: 'Sent', intent: 'info' },
  { name: 'INV-2048', detail: 'Northwind, $1,200.00', status: 'Paid', intent: 'success' },
] as const;

export const OnAPage: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)' }}>
      <div style={gridOf(200)}>
        <Card variant="outline" title="$48,000" description="Monthly revenue" />
        <Card variant="outline" title="5" description="Open invoices" />
        <Card variant="outline" title="12" description="Active projects" />
      </div>
      <Card
        variant="outline"
        title="Recent invoices"
        description="Last 30 days"
        footer={<Button variant="soft">View all</Button>}
      >
        {INVOICES.map((invoice) => (
          <div key={invoice.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--dls-spacing-4)' }}>
            <Text size="s" title={invoice.name} description={invoice.detail} />
            <div style={{ width: 'var(--dls-spacing-20)' }}>
              <Badge variant="soft" size="s" intent={invoice.intent}>{invoice.status}</Badge>
            </div>
          </div>
        ))}
      </Card>
    </div>
  ),
};

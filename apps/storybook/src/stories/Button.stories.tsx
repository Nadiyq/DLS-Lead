import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import {
  ArrowLeft as ArrowLeftIcon,
  ArrowRight as ArrowRightIcon,
  Bold as BoldIcon,
  Download as DownloadIcon,
  Ellipsis as EllipsisIcon,
  Eye as EyeIcon,
  Italic as ItalicIcon,
  Link as LinkIcon,
  List as ListIcon,
  Trash as TrashIcon,
  Underline as UnderlineIcon,
} from 'lucide-react';
import { Button, PlusIcon } from './Button';
import type { ButtonVariant, ButtonIntent } from './Button';
import { ButtonGroup } from './button-group/ButtonGroup';
import { Card } from './card/Card';
import { Text } from './text/Text';
import { Section, Row } from './_helpers/StoryLayout';

const INTENTS: ButtonIntent[] = ['neutral', 'primary', 'info', 'success', 'warning', 'danger'];
const VARIANTS: ButtonVariant[] = ['filled', 'outline', 'soft', 'dotted', 'ghost', 'link'];

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: VARIANTS,
    },
    intent: {
      control: 'select',
      options: INTENTS,
    },
    size: {
      control: 'inline-radio',
      options: ['m', 's'],
    },
    iconOnly: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    onClick: fn(),
    children: 'Button',
    variant: 'filled',
    intent: 'neutral',
    size: 'm',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    icon: <PlusIcon />,
    children: 'Button',
  },
};

// ---------------------------------------------------------------------------
// Variant × Intent matrix (mirrors Figma layout)
// ---------------------------------------------------------------------------

export const Filled: Story = {
  render: () => (
    <Section title="Filled">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent}>
          <Button variant="filled" intent={intent} icon={<PlusIcon />}>Button</Button>
          <Button variant="filled" intent={intent} icon={<PlusIcon />} disabled>Button</Button>
          <Button variant="filled" intent={intent} size="s" icon={<PlusIcon />}>Button</Button>
        </Row>
      ))}
    </Section>
  ),
};

export const Outline: Story = {
  render: () => (
    <Section title="Outline">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent}>
          <Button variant="outline" intent={intent} icon={<PlusIcon />}>Button</Button>
          <Button variant="outline" intent={intent} icon={<PlusIcon />} disabled>Button</Button>
          <Button variant="outline" intent={intent} size="s" icon={<PlusIcon />}>Button</Button>
        </Row>
      ))}
    </Section>
  ),
};

export const Soft: Story = {
  render: () => (
    <Section title="Soft">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent}>
          <Button variant="soft" intent={intent} icon={<PlusIcon />}>Button</Button>
          <Button variant="soft" intent={intent} icon={<PlusIcon />} disabled>Button</Button>
          <Button variant="soft" intent={intent} size="s" icon={<PlusIcon />}>Button</Button>
        </Row>
      ))}
    </Section>
  ),
};

export const Dotted: Story = {
  render: () => (
    <Section title="Dotted">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent}>
          <Button variant="dotted" intent={intent} icon={<PlusIcon />}>Button</Button>
          <Button variant="dotted" intent={intent} icon={<PlusIcon />} disabled>Button</Button>
          <Button variant="dotted" intent={intent} size="s" icon={<PlusIcon />}>Button</Button>
        </Row>
      ))}
    </Section>
  ),
};

export const Ghost: Story = {
  render: () => (
    <Section title="Ghost">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent}>
          <Button variant="ghost" intent={intent} icon={<PlusIcon />}>Button</Button>
          <Button variant="ghost" intent={intent} icon={<PlusIcon />} disabled>Button</Button>
          <Button variant="ghost" intent={intent} size="s" icon={<PlusIcon />}>Button</Button>
        </Row>
      ))}
    </Section>
  ),
};

export const Link: Story = {
  render: () => (
    <Section title="Link">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent}>
          <Button variant="link" intent={intent} icon={<PlusIcon />}>Button</Button>
          <Button variant="link" intent={intent} icon={<PlusIcon />} disabled>Button</Button>
          <Button variant="link" intent={intent} size="s" icon={<PlusIcon />}>Button</Button>
        </Row>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="Size M (32px)">
        <div style={{ display: 'flex', gap: 'var(--dls-spacing-2)', alignItems: 'center' }}>
          {VARIANTS.map((v) => (
            <Button key={v} variant={v} intent="primary" size="m" icon={<PlusIcon />}>Button</Button>
          ))}
        </div>
      </Section>
      <Section title="Size S (24px)">
        <div style={{ display: 'flex', gap: 'var(--dls-spacing-2)', alignItems: 'center' }}>
          {VARIANTS.map((v) => (
            <Button key={v} variant={v} intent="primary" size="s" icon={<PlusIcon />}>Button</Button>
          ))}
        </div>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Icon-only
// ---------------------------------------------------------------------------

export const IconOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-6)' }}>
      <Section title="Icon-only M">
        <div style={{ display: 'flex', gap: 'var(--dls-spacing-2)', alignItems: 'center' }}>
          {VARIANTS.filter((v) => v !== 'link').map((v) => (
            <Button key={v} variant={v} intent="primary" size="m" icon={<PlusIcon />} iconOnly aria-label={`Add item with ${v} button`} />
          ))}
        </div>
      </Section>
      <Section title="Icon-only S">
        <div style={{ display: 'flex', gap: 'var(--dls-spacing-2)', alignItems: 'center' }}>
          {VARIANTS.filter((v) => v !== 'link').map((v) => (
            <Button key={v} variant={v} intent="primary" size="s" icon={<PlusIcon />} iconOnly aria-label={`Add item with ${v} small button`} />
          ))}
        </div>
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// All intents × variants matrix
// ---------------------------------------------------------------------------

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-8)' }}>
      {VARIANTS.map((variant) => (
        <Section key={variant} title={variant.charAt(0).toUpperCase() + variant.slice(1)}>
          {INTENTS.map((intent) => (
            <Row key={intent} label={intent}>
              <Button variant={variant} intent={intent} icon={<PlusIcon />}>Button</Button>
              <Button variant={variant} intent={intent} icon={<PlusIcon />} disabled>Button</Button>
            </Row>
          ))}
        </Section>
      ))}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const actions = { display: 'flex', alignItems: 'center', gap: 'var(--dls-spacing-2)' } as const;
const spread = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--dls-spacing-4)' } as const;

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="Save a form" description="One filled button for the main action, outline next to it.">
        <div style={actions}>
          <Button variant="outline">Cancel</Button>
          <Button>Save changes</Button>
        </div>
      </Card>

      <Card variant="outline" title="Confirm a deletion" description="Danger intent, and labels that name the action.">
        <Text description="Delete the project Website redesign? This cannot be undone." />
        <div style={actions}>
          <Button variant="outline">Keep project</Button>
          <Button intent="danger" icon={<TrashIcon />}>Delete project</Button>
        </div>
      </Card>

      <Card variant="outline" title="Page header" description="Icons help when several actions sit together.">
        <div style={spread}>
          <Text title="Invoices" description="24 in December" />
          <div style={actions}>
            <Button variant="outline" icon={<DownloadIcon />}>Export</Button>
            <Button icon={<PlusIcon />}>New invoice</Button>
          </div>
        </div>
      </Card>

      <Card variant="outline" title="Move through steps" description="Ghost for going back, filled for going forward.">
        <Text description="Step 2 of 4: Billing details" />
        <div style={spread}>
          <Button variant="ghost" icon={<ArrowLeftIcon />}>Back</Button>
          <Button iconEnd={<ArrowRightIcon />}>Continue</Button>
        </div>
      </Card>

      <Card variant="outline" title="Table row" description="Small ghost icon buttons keep dense rows quiet.">
        <div style={spread}>
          <Text title="INV-1042" description="Northwind Traders, $1,250.00" />
          <ButtonGroup variant="ghost" size="s" aria-label="Actions for INV-1042">
            <Button icon={<EyeIcon />} iconOnly aria-label="View INV-1042" />
            <Button icon={<DownloadIcon />} iconOnly aria-label="Download INV-1042" />
            <Button icon={<EllipsisIcon />} iconOnly aria-label="More actions for INV-1042" />
          </ButtonGroup>
        </div>
      </Card>

      <Card variant="outline" title="Editor toolbar" description="Ghost icon buttons, soft marks the one that is on.">
        <ButtonGroup variant="ghost" aria-label="Text formatting">
          <Button variant="soft" icon={<BoldIcon />} iconOnly aria-label="Bold" aria-pressed="true" />
          <Button icon={<ItalicIcon />} iconOnly aria-label="Italic" aria-pressed="false" />
          <Button icon={<UnderlineIcon />} iconOnly aria-label="Underline" aria-pressed="false" />
          <Button icon={<ListIcon />} iconOnly aria-label="Bulleted list" aria-pressed="false" />
          <Button icon={<LinkIcon />} iconOnly aria-label="Insert link" />
        </ButtonGroup>
      </Card>

      <Card variant="outline" title="Add to a list" description="Dotted invites people to add one more item.">
        <Text title="Olivia Hart" description="Admin" />
        <Text title="Daniel Cho" description="Editor" />
        <div style={actions}>
          <Button variant="dotted" icon={<PlusIcon />}>Add team member</Button>
        </div>
      </Card>

      <Card variant="outline" title="Follow-up link" description="Link for a light action next to text.">
        <div style={spread}>
          <Text description="3 of 24 invoices shown" />
          <Button variant="link" intent="info" iconEnd={<ArrowRightIcon />}>View all invoices</Button>
        </div>
      </Card>

      <Card variant="outline" title="Not ready yet" description="Disabled, with text that says what is missing.">
        <div style={spread}>
          <Text description="Choose a plan to continue." />
          <Button disabled>Continue</Button>
        </div>
      </Card>
    </div>
  ),
};

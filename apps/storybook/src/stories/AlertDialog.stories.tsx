import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { AlertDialog, InfoIcon, CheckCircleIcon, AlertTriangleIcon, XCircleIcon } from './AlertDialog';
import { Actions } from './actions/Actions';
import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './card/Card';
import { TextField } from './text-field/TextField';
import type { AlertDialogIntent } from './AlertDialog';
import { Section, Row } from './_helpers/StoryLayout';

const INTENTS: AlertDialogIntent[] = ['neutral', 'primary', 'info', 'success', 'warning', 'danger'];

const INTENT_ICONS: Record<AlertDialogIntent, React.ReactNode> = {
  neutral: <InfoIcon />,
  primary: <InfoIcon />,
  info: <InfoIcon />,
  success: <CheckCircleIcon />,
  warning: <AlertTriangleIcon />,
  danger: <XCircleIcon />,
};

/* ---------------------------------------------------------------------------
   Inline preview wrapper — renders alert dialog panel without <dialog> modal
   behavior so stories are visible in the Storybook canvas.
   --------------------------------------------------------------------------- */

const InlinePanel = ({
  intent = 'neutral' as AlertDialogIntent,
  breakpoint,
  icon,
  title,
  description,
  children,
  primaryAction,
  secondaryAction,
}: {
  intent?: AlertDialogIntent;
  breakpoint?: 'desktop' | 'mobile';
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  primaryAction?: React.ReactNode;
  secondaryAction?: React.ReactNode;
}) => {
  const hasActions = primaryAction || secondaryAction;
  return (
    <div
      className="dls-alert-dialog"
      data-intent={intent}
      data-breakpoint={breakpoint || 'desktop'}
      style={{ position: 'relative', top: 'auto', left: 'auto', transform: 'none', width: breakpoint === 'mobile' ? 343 : undefined }}
    >
      <div className="dls-alert-dialog__content">
        {icon && <span className="dls-alert-dialog__icon" aria-hidden="true">{icon}</span>}
        <div className="dls-alert-dialog__body">
          {(title || description) && (
            <div className="dls-alert-dialog__text">
              {title && <div className="dls-alert-dialog__title">{title}</div>}
              {description && <div className="dls-alert-dialog__description">{description}</div>}
            </div>
          )}
          {children}
        </div>
      </div>
      {hasActions && (
        <Actions
          orientation={breakpoint === 'mobile' ? 'vertical' : 'horizontal'}
          align={breakpoint === 'mobile' ? 'stretch' : 'right'}
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
        />
      )}
    </div>
  );
};

const meta = {
  title: 'Components/AlertDialog',
  component: AlertDialog,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    intent: {
      control: 'select',
      options: INTENTS,
    },
    breakpoint: {
      control: 'inline-radio',
      options: ['desktop', 'mobile'],
    },
    open: { control: 'boolean' },
    title: { control: 'text' },
    description: { control: 'text' },
  },
  args: {
    intent: 'neutral',
    open: false,
    title: 'Alert Dialog Title',
    description: 'This is alert dialog description',
    icon: <InfoIcon />,
  },
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------


// ---------------------------------------------------------------------------
// Playground — opens real <dialog> modal
// ---------------------------------------------------------------------------

export const Playground: Story = {
  render: (args) => {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <Button variant="filled" intent={args.intent} onClick={() => setOpen(true)}>
          Open Alert Dialog
        </Button>
        <AlertDialog
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          icon={INTENT_ICONS[args.intent || 'neutral']}
          primaryAction={
            <Button variant="filled" intent={args.intent} onClick={() => setOpen(false)}>
              Action 1
            </Button>
          }
          secondaryAction={
            <Button variant="outline" intent={args.intent} onClick={() => setOpen(false)}>
              Action 2
            </Button>
          }
        />
      </>
    );
  },
};

// ---------------------------------------------------------------------------
// All intents — Desktop (inline panels)
// ---------------------------------------------------------------------------

export const AllIntentsDesktop: Story = {
  render: () => (
    <Section title="All Intents (Desktop)">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent} align="start">
          <InlinePanel
            intent={intent}
            breakpoint="desktop"
            icon={INTENT_ICONS[intent]}
            title="Alert Dialog Title"
            description="This is alert dialog description"
            primaryAction={<Button variant="filled" intent={intent} size="m">Action 1</Button>}
            secondaryAction={<Button variant="outline" intent={intent} size="m">Action 2</Button>}
          />
        </Row>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// All intents — Mobile (inline panels)
// ---------------------------------------------------------------------------

export const AllIntentsMobile: Story = {
  render: () => (
    <Section title="All Intents (Mobile)">
      {INTENTS.map((intent) => (
        <Row key={intent} label={intent} align="start">
          <InlinePanel
            intent={intent}
            breakpoint="mobile"
            icon={INTENT_ICONS[intent]}
            title="Alert Dialog Title"
            description="This is alert dialog description"
            primaryAction={<Button variant="filled" intent={intent} size="m">Action 1</Button>}
            secondaryAction={<Button variant="outline" intent={intent} size="m">Action 2</Button>}
          />
        </Row>
      ))}
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Without icon
// ---------------------------------------------------------------------------

export const WithoutIcon: Story = {
  render: () => (
    <Section title="Without Icon">
      <InlinePanel
        intent="danger"
        breakpoint="desktop"
        title="Delete this item?"
        description="This action cannot be undone. All associated data will be permanently removed."
        primaryAction={<Button variant="filled" intent="danger" size="m">Delete</Button>}
        secondaryAction={<Button variant="outline" intent="danger" size="m">Cancel</Button>}
      />
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Without description
// ---------------------------------------------------------------------------

export const WithoutDescription: Story = {
  render: () => (
    <Section title="Without Description">
      <InlinePanel
        intent="warning"
        breakpoint="desktop"
        icon={<AlertTriangleIcon />}
        title="Are you sure you want to leave?"
        primaryAction={<Button variant="filled" intent="warning" size="m">Leave</Button>}
        secondaryAction={<Button variant="outline" intent="warning" size="m">Stay</Button>}
      />
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Primary action only
// ---------------------------------------------------------------------------

export const PrimaryActionOnly: Story = {
  render: () => (
    <Section title="Primary Action Only">
      <InlinePanel
        intent="info"
        breakpoint="desktop"
        icon={<InfoIcon />}
        title="Update available"
        description="A new version is ready to install."
        primaryAction={<Button variant="filled" intent="info" size="m">Update now</Button>}
      />
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Open and close — the real modal
// ---------------------------------------------------------------------------

export const OpenAndClose: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    const close = () => setOpen(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Delete project</Button>
        <AlertDialog
          intent="danger"
          open={open}
          onClose={close}
          icon={<XCircleIcon />}
          title={'Delete "Website relaunch"?'}
          description="24 tasks and 8 files will be deleted. This can't be undone."
          secondaryAction={<Button intent="danger" onClick={close}>Cancel</Button>}
          primaryAction={<Button intent="danger" onClick={close}>Delete</Button>}
        />
      </>
    );
  },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Delete project' }));
    const dialog = await screen.findByRole('alertdialog', { name: 'Delete "Website relaunch"?' });
    await expect(dialog).toHaveAccessibleDescription("24 tasks and 8 files will be deleted. This can't be undone.");
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
  },
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

const PROJECTS = [
  { name: 'Website relaunch', detail: '24 tasks, 8 files', status: 'Active', intent: 'success' },
  { name: 'Spring campaign', detail: '11 tasks, 3 files', status: 'Active', intent: 'success' },
  { name: 'Annual report', detail: '9 tasks, 14 files', status: 'In review', intent: 'warning' },
  { name: 'Customer survey', detail: '17 tasks, 2 files', status: 'Done', intent: 'neutral' },
  { name: 'Office move', detail: '32 tasks, 6 files', status: 'Done', intent: 'neutral' },
] as const;

const DeleteProject = () => (
  <InlinePanel
    intent="danger"
    icon={<XCircleIcon />}
    title={'Delete "Website relaunch"?'}
    description="24 tasks and 8 files will be deleted. This can't be undone."
    secondaryAction={<Button intent="danger">Cancel</Button>}
    primaryAction={<Button intent="danger">Delete project</Button>}
  />
);

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="Confirm something permanent" description="Name what is deleted and repeat it on the button.">
        <DeleteProject />
      </Card>

      <Card variant="outline" title="Stop before work is lost" description="Both buttons say what happens next.">
        <InlinePanel
          intent="warning"
          icon={<AlertTriangleIcon />}
          title="Leave without saving?"
          description="Your changes to the March invoice will be lost."
          secondaryAction={<Button intent="warning">Keep editing</Button>}
          primaryAction={<Button intent="warning">Leave page</Button>}
        />
      </Card>

      <Card variant="outline" title="One way forward" description="Leave the secondary button out when there is no choice.">
        <InlinePanel
          intent="info"
          icon={<InfoIcon />}
          title="Your session has ended"
          description="Sign in again to continue. Your draft is saved."
          primaryAction={<Button intent="info">Sign in</Button>}
        />
      </Card>

      <Card variant="outline" title="Ask for one detail" description="Put a single field in the slot. For more, use Dialog.">
        <InlinePanel
          intent="danger"
          icon={<XCircleIcon />}
          title="Delete the Northwind workspace?"
          description="Type the workspace name to confirm."
          secondaryAction={<Button intent="danger">Cancel</Button>}
          primaryAction={<Button intent="danger">Delete workspace</Button>}
        >
          <TextField aria-label="Workspace name" placeholder="Northwind" />
        </InlinePanel>
      </Card>

      <Card variant="outline" title="Long title and text" description="Both wrap, and the icon stays on the first line.">
        <InlinePanel
          intent="neutral"
          icon={<InfoIcon />}
          title="Transfer ownership of the Northwind workspace to Priya Nair?"
          description="Priya will manage billing, members and all 12 projects. You stay in the workspace as an admin, but you can't take ownership back yourself."
          secondaryAction={<Button intent="neutral">Cancel</Button>}
          primaryAction={<Button intent="neutral">Transfer ownership</Button>}
        />
      </Card>

      <Card variant="outline" title="On a phone" description="Buttons are stacked, with the main one last.">
        <InlinePanel
          intent="danger"
          breakpoint="mobile"
          icon={<XCircleIcon />}
          title="Cancel your plan?"
          description="You keep the Team plan until 31 March. After that, 6 members lose access."
          secondaryAction={<Button intent="danger">Keep plan</Button>}
          primaryAction={<Button intent="danger">Cancel plan</Button>}
        />
      </Card>
    </div>
  ),
};

export const OverAPage: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Card variant="outline" title="Projects">
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)', fontFamily: 'var(--dls-font-family)' }}>
        {PROJECTS.map((project) => (
          <div key={project.name} aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--dls-spacing-4)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-0-5)' }}>
              <span style={{ fontSize: 'var(--dls-text-m-font-size)', lineHeight: 'var(--dls-text-m-line-height)', fontWeight: 'var(--dls-font-weight-medium)', color: 'var(--dls-color-text-primary)' }}>{project.name}</span>
              <span style={{ fontSize: 'var(--dls-text-s-font-size)', lineHeight: 'var(--dls-text-s-line-height)', color: 'var(--dls-color-text-secondary)' }}>{project.detail}</span>
            </div>
            <div style={{ width: 'var(--dls-spacing-20)' }}>
              <Badge variant="soft" size="s" intent={project.intent}>{project.status}</Badge>
            </div>
          </div>
        ))}
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', background: 'var(--dls-color-component-dialog-overlay)' }}>
          <DeleteProject />
        </div>
      </div>
    </Card>
  ),
};

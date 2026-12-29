import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Actions } from './Actions';
import { Trash as TrashIcon } from 'lucide-react';
import { Button } from '../Button';
import { Card } from '../card/Card';
import { Text } from '../text/Text';

const meta = {
  title: 'Components/Actions',
  component: Actions,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    size: { control: 'select', options: ['m', 's'] },
    align: { control: 'select', options: ['left', 'center', 'right', 'stretch'] },
    primaryAction: { control: false },
    secondaryAction: { control: false },
  },
  args: {
    orientation: 'horizontal',
    size: 'm',
    align: 'left',
    primaryAction: <Button>Save changes</Button>,
    secondaryAction: <Button>Cancel</Button>,
  },
} satisfies Meta<typeof Actions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const cancel = canvas.getByRole('button', { name: 'Cancel' });
    const save = canvas.getByRole('button', { name: 'Save changes' });
    await expect(cancel).toHaveAttribute('data-variant', 'outline');
    await expect(save).toHaveAttribute('data-variant', 'filled');
    await userEvent.tab();
    await expect(cancel).toHaveFocus();
    await userEvent.tab();
    await expect(save).toHaveFocus();
  },
};

/** The primary action is at the bottom, and last in the tab order. */
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  play: async ({ canvas }) => {
    const [first, second] = canvas.getAllByRole('button');
    await expect(first).toHaveAccessibleName('Cancel');
    await expect(second).toHaveAccessibleName('Save changes');
  },
};

export const Small: Story = {
  args: { size: 's' },
  play: async ({ canvas }) => {
    for (const button of canvas.getAllByRole('button')) await expect(button).toHaveAttribute('data-size', 's');
  },
};

export const PrimaryOnly: Story = {
  args: { secondaryAction: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('button')).toHaveLength(1);
  },
};

export const Alignment: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      {(['horizontal', 'vertical'] as const).flatMap((orientation) =>
        (['left', 'center', 'right', 'stretch'] as const).map((align) => (
          <Card key={`${orientation}-${align}`} variant="outline" title={`${orientation}, ${align}`}>
            <Actions
              orientation={orientation}
              align={align}
              primaryAction={<Button>Save changes</Button>}
              secondaryAction={<Button>Cancel</Button>}
            />
          </Card>
        )),
      )}
    </div>
  ),
};

/** Same content as the Figma playground. */
export const UseCases: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="Save a form" description="One filled button for the main action, outline next to it.">
        <Actions primaryAction={<Button>Save changes</Button>} secondaryAction={<Button>Cancel</Button>} />
      </Card>

      <Card variant="outline" title="Confirm a deletion" description="Danger intent, and labels that name the action.">
        <Text description="Delete the project Website redesign? This cannot be undone." />
        <Actions
          primaryAction={<Button intent="danger" icon={<TrashIcon />}>Delete project</Button>}
          secondaryAction={<Button>Keep project</Button>}
        />
      </Card>

      <Card variant="outline" title="Stack on a phone" description="Vertical and full width, with the main action last.">
        <Text description="Turn on two-step sign-in to protect your account." />
        <div style={{ maxWidth: 320 }}>
          <Actions
            orientation="vertical"
            align="stretch"
            primaryAction={<Button>Turn on two-step sign-in</Button>}
            secondaryAction={<Button>Not now</Button>}
          />
        </div>
      </Card>

      <Card variant="outline" title="Answer a notice" description="Size s fits alerts and other compact places.">
        <Text title="Your trial ends in 3 days" description="Add a payment method to keep your 12 projects." />
        <Actions
          size="s"
          primaryAction={<Button>Add payment method</Button>}
          secondaryAction={<Button>Compare plans</Button>}
        />
      </Card>

      <Card variant="outline" title="One action only" description="Leave out the secondary action when there is no real choice.">
        <Text title="No invoices yet" description="Create your first invoice to start getting paid." />
        <Actions primaryAction={<Button>Create invoice</Button>} />
      </Card>
    </div>
  ),
};

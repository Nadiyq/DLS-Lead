import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { PasswordField, type PasswordFieldProps } from './PasswordField';

const meta = {
  title: 'Components/PasswordField',
  component: PasswordField,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 364 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PasswordField>;

export default meta;
type Story = StoryObj<typeof meta>;

const Example = ({ value: initialValue = '', ...props }: PasswordFieldProps) => {
  const [value, setValue] = React.useState(initialValue);
  return (
    <PasswordField
      {...props}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onClear={() => setValue('')}
    />
  );
};

export const Playground: Story = {
  args: { label: 'Password', placeholder: 'Enter a password', hint: 'At least 12 characters.', clearable: true },
  render: (args) => <Example {...args} />,
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)' }}>
      <Example label="Normal" placeholder="Enter a password" />
      <Example label="Filled" value="river-stone-42" />
      <Example label="Filled, visible" value="river-stone-42" defaultVisible />
      <Example label="Error" value="river" clearable error="Use at least 12 characters." />
      <Example label="Disabled" value="river-stone-42" disabled />
    </div>
  ),
};

export const ShowAndHide: Story = {
  render: () => <Example label="Password" value="river-stone-42" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Password');
    await expect(input).toHaveAttribute('type', 'password');
    await userEvent.click(canvas.getByRole('button', { name: 'Show password' }));
    await expect(input).toHaveAttribute('type', 'text');
    await userEvent.click(canvas.getByRole('button', { name: 'Hide password' }));
    await expect(input).toHaveAttribute('type', 'password');
  },
};

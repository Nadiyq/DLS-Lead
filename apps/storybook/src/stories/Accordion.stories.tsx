import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, userEvent } from 'storybook/test';
import { Accordion, AccordionItem } from './Accordion';
import { Card } from './card/Card';
import { Checkbox } from './checkbox/Checkbox';
import { Switcher } from './switcher/Switcher';
import { Section } from './_helpers/StoryLayout';

const meta = {
  title: 'Components/Accordion',
  component: AccordionItem,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  // The accordion fills its parent, so the small examples get the 328px width used in Figma
  decorators: [
    (Story, { parameters }) =>
      parameters.layout === 'padded' ? <Story /> : <div style={{ width: 328 }}><Story /></div>,
  ],
  argTypes: {
    title:       { control: 'text' },
    disabled:    { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
  },
  args: {
    title: 'Accordion title',
    children: 'This is content text',
  },
} satisfies Meta<typeof AccordionItem>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Playground
// ---------------------------------------------------------------------------

export const Playground: Story = {
  args: {
    title: 'Accordion title',
    children: 'This is content text',
  },
};

// ---------------------------------------------------------------------------
// Single item states
// ---------------------------------------------------------------------------

export const Closed: Story = {
  args: {
    title: 'Accordion title',
    children: 'This is content text',
  },
};

export const Open: Story = {
  args: {
    title: 'Accordion title',
    children: 'This is content text',
    defaultOpen: true,
  },
};

export const Disabled: Story = {
  args: {
    title: 'Accordion title',
    children: 'This is content text',
    disabled: true,
  },
};

export const DisabledOpen: Story = {
  args: {
    title: 'Accordion title',
    children: 'This is content text',
    defaultOpen: true,
    disabled: true,
  },
};

// ---------------------------------------------------------------------------
// Group
// ---------------------------------------------------------------------------

export const Group: Story = {
  render: () => (
    <Section title="Accordion Group">
      <Accordion>
        <AccordionItem title="Accordion title">This is content text</AccordionItem>
        <AccordionItem title="Accordion title" defaultOpen>This is content text</AccordionItem>
        <AccordionItem title="Accordion title">This is content text</AccordionItem>
        <AccordionItem title="Accordion title">This is content text</AccordionItem>
        <AccordionItem title="Accordion title">This is content text</AccordionItem>
      </Accordion>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Rich content
// ---------------------------------------------------------------------------

export const WithRichContent: Story = {
  render: () => (
    <Section title="Rich Content">
      <Accordion>
        <AccordionItem title="What is a design system?">
          A design system is a collection of reusable components, patterns, and guidelines
          that help teams build consistent user interfaces efficiently.
        </AccordionItem>
        <AccordionItem title="How do I use tokens?" defaultOpen>
          Tokens are referenced as CSS custom properties in component styles.
          Use semantic tokens (Layer 2) in components, not primitives.
        </AccordionItem>
        <AccordionItem title="What are the available states?">
          Each AccordionItem supports normal, hover, focus, pressed, and disabled states,
          all driven by the design token system via CSS pseudo-classes.
        </AccordionItem>
      </Accordion>
    </Section>
  ),
};

// ---------------------------------------------------------------------------
// Use cases: the same examples as in the Figma playground
// ---------------------------------------------------------------------------

type Option = { label: string; checked: boolean };

/** One line of help followed by controls, as in the Figma content slot */
const Options = ({ control: Control, help, options }: {
  control: typeof Switcher | typeof Checkbox;
  help: string;
  options: Option[];
}) => {
  const [values, setValues] = React.useState(options);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-3)' }}>
      <span>{help}</span>
      {values.map(({ label, checked }) => (
        <Control
          key={label}
          label={label}
          checked={checked}
          onChange={(next: boolean) =>
            setValues((all) => all.map((o) => (o.label === label ? { ...o, checked: next } : o)))
          }
        />
      ))}
    </div>
  );
};

export const UseCases: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card type="outline" title="Questions and answers" description="One answer open, so people see how it works.">
        <Accordion>
          <AccordionItem title="When will I be charged?" defaultOpen>
            On the first day of each billing month. The invoice goes to the billing contact.
          </AccordionItem>
          <AccordionItem title="Can I change my plan later?">
            Yes. The new price applies from the next billing month.
          </AccordionItem>
          <AccordionItem title="How do refunds work?">
            Write to support within 14 days and the money goes back to the same card.
          </AccordionItem>
        </Accordion>
      </Card>

      <Card type="outline" title="Settings by topic" description="Controls go in the slot, under one line of help.">
        <Accordion>
          <AccordionItem title="Email notifications" defaultOpen>
            <Options
              control={Switcher}
              help="Choose what we email you about."
              options={[
                { label: 'New comments', checked: true },
                { label: 'Weekly summary', checked: true },
                { label: 'Product news', checked: false },
              ]}
            />
          </AccordionItem>
          <AccordionItem title="Security">Two-step sign-in is on for everyone in the workspace.</AccordionItem>
          <AccordionItem title="Connected apps">No apps are connected yet.</AccordionItem>
        </Accordion>
      </Card>

      <Card type="outline" title="Filters in a side panel" description="Several groups can stay open at the same time.">
        <Accordion>
          <AccordionItem title="Status" defaultOpen>
            <Options
              control={Checkbox}
              help="Show invoices that are:"
              options={[
                { label: 'Paid', checked: true },
                { label: 'Overdue', checked: true },
                { label: 'Draft', checked: false },
              ]}
            />
          </AccordionItem>
          <AccordionItem title="Amount">Any amount</AccordionItem>
          <AccordionItem title="Due date">Any date</AccordionItem>
        </Accordion>
      </Card>

      <Card type="outline" title="Details on demand" description="Short facts first, the rest when it is needed.">
        <Accordion>
          <AccordionItem title="Delivery" defaultOpen>
            Leaves the Rotterdam warehouse on March 14 and arrives in 2 to 3 days.
          </AccordionItem>
          <AccordionItem title="Returns">Free for 30 days after delivery.</AccordionItem>
          <AccordionItem title="Warranty">Two years, starting on the delivery date.</AccordionItem>
        </Accordion>
      </Card>

      <Card type="outline" title="Long title and text" description="The title wraps and the chevron keeps its place.">
        <Accordion>
          <AccordionItem
            title="What happens to shared projects, comments and files when a team member leaves the workspace?"
            defaultOpen
          >
            Everything they shared stays in the workspace. Projects they owned move to the workspace admin, who can
            pass them to someone else. Private drafts are deleted after 30 days.
          </AccordionItem>
          <AccordionItem title="Who can export our data?">Workspace admins and owners.</AccordionItem>
        </Accordion>
      </Card>

      <Card type="outline" title="One section on its own" description="Use AccordionItem without the group.">
        <AccordionItem title="Advanced options" defaultOpen>
          Most teams keep the defaults. Change these only if your IT team asks for it.
        </AccordionItem>
      </Card>
    </div>
  ),
  play: async ({ canvas }) => {
    const refunds = canvas.getByRole('button', { name: 'How do refunds work?' });
    await expect(refunds).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(refunds);
    await expect(refunds).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('button', { name: 'When will I be charged?' })).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(refunds);
    await expect(refunds).toHaveAttribute('aria-expanded', 'false');
  },
};

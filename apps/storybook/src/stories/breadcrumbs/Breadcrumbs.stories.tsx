import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { expect, userEvent } from 'storybook/test';
import { Slash as SlashIcon } from 'lucide-react';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';
import { Actions } from '../actions/Actions';
import { Button } from '../Button';
import { Card } from '../card/Card';
import { ContextMenu, ContextMenuItem } from '../context-menu/ContextMenu';

const meta = {
  title: 'Components/Breadcrumbs',
  component: Breadcrumbs,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, fontFamily: 'var(--dls-font-family)', color: 'var(--dls-color-text-primary)' }}>
      {title}
    </h3>
    {children}
  </div>
);

const PageTitle = ({ title, description }: { title: string; description: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-0-5)', fontFamily: 'var(--dls-font-family)' }}>
    <h2 style={{ margin: 0, fontSize: 'var(--dls-text-xl-font-size)', lineHeight: 'var(--dls-text-xl-line-height)', fontWeight: 'var(--dls-font-weight-medium)', color: 'var(--dls-color-text-primary)' }}>
      {title}
    </h2>
    <p style={{ margin: 0, fontSize: 'var(--dls-text-s-font-size)', lineHeight: 'var(--dls-text-s-line-height)', color: 'var(--dls-color-text-secondary)' }}>
      {description}
    </p>
  </div>
);

// ---------------------------------------------------------------------------
// Default
// ---------------------------------------------------------------------------

const defaultItems: BreadcrumbItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Products', href: '#' },
  { label: 'Category', href: '#' },
  { type: 'current', label: 'Current Page' },
];

export const Default: Story = {
  args: { items: defaultItems },
};

// ---------------------------------------------------------------------------
// With dropdown
// ---------------------------------------------------------------------------

const dropdownItems: BreadcrumbItem[] = [
  { label: 'Home', href: '#' },
  { type: 'dropdown', label: 'Products', href: '#' },
  { label: 'Category', href: '#' },
  { type: 'current', label: 'Current Page' },
];

export const WithDropdown: Story = {
  args: { items: dropdownItems },
};

// ---------------------------------------------------------------------------
// With collapsed (more)
// ---------------------------------------------------------------------------

const collapsedItems: BreadcrumbItem[] = [
  { label: 'Home', href: '#' },
  { type: 'more', onClick: () => alert('Show hidden items') },
  { type: 'dropdown', label: 'Products', href: '#' },
  { label: 'Category', href: '#' },
  { label: 'Subcategory', href: '#' },
  { type: 'current', label: 'Current Page' },
];

export const WithCollapsed: Story = {
  args: { items: collapsedItems },
};

// ---------------------------------------------------------------------------
// With a menu: `open` tells screen readers whether it is showing
// ---------------------------------------------------------------------------

const MenuExample = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <div
      style={{ position: 'relative', minHeight: 160 }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
    >
      <Breadcrumbs items={[
        { label: 'Home', href: '#' },
        { type: 'more', open, onClick: () => setOpen(!open) },
        { label: 'Invoices', href: '#' },
        { type: 'current', label: 'INV-2048' },
      ]} />
      {open && (
        <div style={{ position: 'absolute', insetBlockStart: 'var(--dls-spacing-6)', insetInlineStart: 'var(--dls-spacing-16)' }}>
          <ContextMenu>
            <ContextMenuItem label="Customers" onClick={() => setOpen(false)} />
            <ContextMenuItem label="Northwind Trading" onClick={() => setOpen(false)} />
          </ContextMenu>
        </div>
      )}
    </div>
  );
};

export const WithMenu: Story = {
  args: { items: collapsedItems },
  render: () => <MenuExample />,
  play: async ({ canvas }) => {
    const more = canvas.getByRole('button', { name: 'Show more breadcrumbs' });
    await expect(more).toHaveAttribute('aria-haspopup', 'menu');
    await expect(more).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(more);
    await expect(more).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('menuitem', { name: 'Northwind Trading' })).toBeVisible();
  },
};

// ---------------------------------------------------------------------------
// Full example (matches Figma assembly)
// ---------------------------------------------------------------------------

const fullItems: BreadcrumbItem[] = [
  { label: 'Breadcrumb', href: '#' },
  { type: 'more', onClick: () => alert('Show hidden items') },
  { type: 'dropdown', label: 'Breadcrumb', href: '#' },
  { label: 'Breadcrumb', href: '#' },
  { label: 'Breadcrumb', href: '#' },
  { type: 'current', label: 'Breadcrumb' },
];

export const FullExample: Story = {
  args: { items: fullItems },
};

// ---------------------------------------------------------------------------
// Custom separator (slash) — matches Figma instance swap
// ---------------------------------------------------------------------------

export const SlashSeparator: Story = {
  args: {
    items: defaultItems,
    separator: <SlashIcon />,
  },
};

// ---------------------------------------------------------------------------
// Text separator
// ---------------------------------------------------------------------------

export const TextSeparator: Story = {
  args: {
    items: defaultItems,
    separator: <span style={{ color: 'var(--dls-color-text-secondary)', fontSize: 'var(--dls-text-m-font-size)' }}>/</span>,
  },
};

// ---------------------------------------------------------------------------
// All item types
// ---------------------------------------------------------------------------

export const AllItemTypes: Story = {
  args: { items: defaultItems },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <Section title="Simple path">
        <Breadcrumbs aria-label="Breadcrumb: simple path" items={[
          { label: 'Home', href: '#' },
          { label: 'Settings', href: '#' },
          { type: 'current', label: 'Profile' },
        ]} />
      </Section>
      <Section title="With more (collapsed)">
        <Breadcrumbs aria-label="Breadcrumb: with more (collapsed)" items={[
          { label: 'Home', href: '#' },
          { type: 'more' },
          { label: 'Settings', href: '#' },
          { type: 'current', label: 'Profile' },
        ]} />
      </Section>
      <Section title="With dropdown">
        <Breadcrumbs aria-label="Breadcrumb: with dropdown" items={[
          { label: 'Home', href: '#' },
          { type: 'dropdown', label: 'Workspace', href: '#' },
          { type: 'current', label: 'Dashboard' },
        ]} />
      </Section>
      <Section title="Two items only">
        <Breadcrumbs aria-label="Breadcrumb: two items only" items={[
          { label: 'Home', href: '#' },
          { type: 'current', label: 'Page' },
        ]} />
      </Section>
      <Section title="Custom separator (slash)">
        <Breadcrumbs aria-label="Breadcrumb: custom separator (slash)" separator={<SlashIcon />} items={[
          { label: 'Home', href: '#' },
          { label: 'Products', href: '#' },
          { type: 'current', label: 'Detail' },
        ]} />
      </Section>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Use cases (same content as the Figma playground)
// ---------------------------------------------------------------------------

export const UseCases: Story = {
  args: { items: defaultItems },
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="Path to a page" description="The most common use: up to three levels, all visible.">
        <Breadcrumbs aria-label="Breadcrumb: path to a page" items={[
          { label: 'Home', href: '#' },
          { label: 'Settings', href: '#' },
          { type: 'current', label: 'Billing' },
        ]} />
      </Card>

      <Card variant="outline" title="Deep path" description="The middle levels go behind the more button.">
        <Breadcrumbs aria-label="Breadcrumb: deep path" items={[
          { label: 'Home', href: '#' },
          { type: 'more' },
          { label: 'Invoices', href: '#' },
          { type: 'current', label: 'INV-2048' },
        ]} />
      </Card>

      <Card variant="outline" title="Switch without going back" description="The dropdown lists the other projects on the same level.">
        <Breadcrumbs aria-label="Breadcrumb: switch project" items={[
          { label: 'Projects', href: '#' },
          { type: 'dropdown', label: 'Mobile app' },
          { type: 'current', label: 'Roadmap' },
        ]} />
      </Card>

      <Card variant="outline" title="Above a page title" description="Breadcrumbs go first, then the title and its actions.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--dls-spacing-4)' }}>
          <Breadcrumbs aria-label="Breadcrumb: page header" items={[
            { label: 'Home', href: '#' },
            { label: 'Customers', href: '#' },
            { type: 'current', label: 'Northwind Trading' },
          ]} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--dls-spacing-4)' }}>
            <PageTitle title="Northwind Trading" description="Customer since March 2024" />
            <div>
              <Actions size="s" secondaryAction={<Button>Edit</Button>} primaryAction={<Button>New invoice</Button>} />
            </div>
          </div>
        </div>
      </Card>

      <Card variant="outline" title="Long page name" description="Hide the middle levels first, keep the page name whole.">
        <Breadcrumbs aria-label="Breadcrumb: long page name" items={[
          { label: 'Research', href: '#' },
          { type: 'more' },
          { type: 'current', label: 'Onboarding interviews with new customers' },
        ]} />
      </Card>

      <Card variant="outline" title="Slash as separator" description="For file paths, repositories and documentation.">
        <Breadcrumbs aria-label="Breadcrumb: slash as separator" separator={<SlashIcon />} items={[
          { label: 'docs', href: '#' },
          { label: 'api-reference', href: '#' },
          { type: 'current', label: 'webhooks.md' },
        ]} />
      </Card>
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Bell as BellIcon,
  Building2 as Building2Icon,
  CreditCard as CreditCardIcon,
  FileImage as FileImageIcon,
  FileSpreadsheet as FileSpreadsheetIcon,
  FileText as FileTextIcon,
  TriangleAlert as TriangleAlertIcon,
  Users as UsersIcon,
} from 'lucide-react';
import type { CSSProperties } from 'react';
import { Card } from '../card/Card';
import { Checkmark } from '../checkmark/Checkmark';
import { IconShape } from '../icon-shape/IconShape';
import { TableCell } from '../table-cell/TableCell';
import { TableHeaderCell } from '../table-header-cell/TableHeaderCell';
import { Tabs } from '../tabs/Tabs';
import { Text } from '../text/Text';

/**
 * Figma has an `icon-slot` component for an icon on its own. React has none:
 * pass a `lucide-react` icon to the parent, which sets its size and colour.
 *
 * | Figma size | Icon | Line |
 * |---|---|---|
 * | `xs` | 12px | 1px |
 * | `s` | 16px | 1.33px |
 * | `m` | 24px | 2px |
 *
 * Lucide scales the line with the icon, so leave `strokeWidth` alone.
 */
const meta = {
  title: 'Foundations/Icons',
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const inline = (gap: string): CSSProperties => ({ display: 'flex', alignItems: 'center', gap: `var(--dls-spacing-${gap})` });

const SIZES = [
  { label: 'xs, 12px', size: 12 },
  { label: 's, 16px', size: 16 },
  { label: 'm, 24px', size: 24 },
];

/** The same examples as the playground on the Icons page in Figma. */
export const UseCases: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))', gap: 'var(--dls-spacing-6)' }}>
      <Card variant="outline" title="Three sizes" description="The line gets thinner as the icon gets smaller.">
        <div style={{ ...inline('6'), color: 'var(--dls-color-text-secondary)' }}>
          {SIZES.map(({ label, size }) => (
            <div key={size} style={inline('2')}>
              <BellIcon size={size} aria-hidden="true" />
              <Text description={label} />
            </div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="Column sorting" description="Extra small, so the column name stays first.">
        <div role="table" aria-label="Invoices">
          <div role="row" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
            {['Customer', 'Due date', 'Status'].map((text) => <TableHeaderCell key={text} text={text} sortable />)}
          </div>
        </div>
      </Card>

      <Card variant="outline" title="Tabs with icons" description="Small, before the label, on every tab or none.">
        <div style={{ display: 'flex' }}>
          <Tabs
            value="billing"
            items={[
              { value: 'members', label: 'Members', icon: <UsersIcon aria-hidden="true" /> },
              { value: 'billing', label: 'Billing', icon: <CreditCardIcon aria-hidden="true" /> },
              { value: 'company', label: 'Company', icon: <Building2Icon aria-hidden="true" /> },
            ]}
          />
        </div>
      </Card>

      <Card variant="outline" title="File names in a table" description="Small, the same size in every row.">
        <div role="table" aria-label="Files">
          {[
            { text: 'Invoices Q4 2026.xlsx', icon: <FileSpreadsheetIcon aria-hidden="true" /> },
            { text: 'Harbor Foods contract, signed copy.pdf', icon: <FileTextIcon aria-hidden="true" /> },
            { text: 'Storefront photo.png', icon: <FileImageIcon aria-hidden="true" /> },
          ].map(({ text, icon }) => (
            <div role="row" key={text}><TableCell text={text} icon={icon} padding={false} /></div>
          ))}
        </div>
      </Card>

      <Card variant="outline" title="Something needs attention" description="Medium, on a colored shape.">
        <div style={inline('4')}>
          <IconShape intent="warning"><TriangleAlertIcon aria-hidden="true" /></IconShape>
          <Text title="Card expires in 5 days" description="Update it to keep the Pro plan" />
        </div>
      </Card>

      <Card variant="outline" title="Finished steps" description="A checkmark means the step is done.">
        <div style={{ display: 'grid', gap: 'var(--dls-spacing-3)' }}>
          {['Workspace created', 'Team invited', 'Payment method added'].map((step) => (
            <div key={step} style={inline('2')}>
              <Checkmark size="xs" />
              <Text description={step} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  ),
};

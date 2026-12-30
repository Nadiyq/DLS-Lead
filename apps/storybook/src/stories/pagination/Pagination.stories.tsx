import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { PageButton, ItemsPerPage, Pagination } from './Pagination';
import { Section } from '../_helpers/StoryLayout';
import { Text } from '../text/Text';
import { Badge } from '../Badge';
import { CarouselDots } from '../carousel/CarouselDots';

/* ===========================================================================
   PageButton stories
   =========================================================================== */

const pageButtonMeta = {
  title: 'Components/Pagination/PageButton',
  component: PageButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof PageButton>;

export default pageButtonMeta;
type PBStory = StoryObj<typeof pageButtonMeta>;

/* ---------------------------------------------------------------------------
   Playground
   --------------------------------------------------------------------------- */

export const Playground: PBStory = {
  args: {
    type: 'number',
    children: '1',
    selected: false,
    disabled: false,
  },
};

/* ---------------------------------------------------------------------------
   All types
   --------------------------------------------------------------------------- */

export const AllTypes: PBStory = {
  args: { children: '1' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Section layout="flat" size="s" title="Number">
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <PageButton type="number">1</PageButton>
          <PageButton type="number" selected>2</PageButton>
          <PageButton type="number">3</PageButton>
          <PageButton type="number" disabled>4</PageButton>
        </div>
      </Section>
      <Section layout="flat" size="s" title="More (ellipsis)">
        <div style={{ display: 'flex', gap: 4 }}>
          <PageButton type="more" />
          <PageButton type="more" disabled />
        </div>
      </Section>
      <Section layout="flat" size="s" title="Previous / Next">
        <div style={{ display: 'flex', gap: 8 }}>
          <PageButton type="previous" />
          <PageButton type="next" />
        </div>
      </Section>
      <Section layout="flat" size="s" title="Previous / Next — disabled">
        <div style={{ display: 'flex', gap: 8 }}>
          <PageButton type="previous" disabled />
          <PageButton type="next" disabled />
        </div>
      </Section>
    </div>
  ),
};

/* ---------------------------------------------------------------------------
   States
   --------------------------------------------------------------------------- */

export const States: PBStory = {
  args: { children: '1' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Section layout="flat" size="s" title="Number states (hover/focus are interactive — try them)">
        <div style={{ display: 'flex', gap: 4 }}>
          <PageButton type="number">Normal</PageButton>
          <PageButton type="number" selected>Selected</PageButton>
          <PageButton type="number" disabled>Disabled</PageButton>
        </div>
      </Section>
    </div>
  ),
};

/* ---------------------------------------------------------------------------
   Items per page
   --------------------------------------------------------------------------- */

export const ItemsPerPageStory: PBStory = {
  args: { children: '1' },
  render: () => {
    const Wrapper = () => {
      const [size, setSize] = useState(10);
      return (
        <ItemsPerPage
          value={size}
          total={500}
          options={[5, 10, 20, 50, 100]}
          onChange={setSize}
        />
      );
    };
    return <Wrapper />;
  },
};

/* ---------------------------------------------------------------------------
   Full pagination
   --------------------------------------------------------------------------- */

export const FullPagination: PBStory = {
  args: { children: '1' },
  render: () => {
    const Wrapper = () => {
      const [page, setPage] = useState(1);
      const [pageSize, setPageSize] = useState(10);
      const totalItems = 500;
      const totalPages = Math.ceil(totalItems / pageSize);

      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <Section layout="flat" size="s" title="Bordered (default) — with items-per-page">
            <Pagination aria-label="Pagination: bordered (default) — with items-per-page"
              currentPage={page}
              totalPages={totalPages}
              totalItems={totalItems}
              pageSize={pageSize}
              onPageChange={setPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setPage(1);
              }}
            />
          </Section>

          <Section layout="flat" size="s" title="Bordered — pages only">
            <Pagination aria-label="Pagination: bordered — pages only"
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </Section>

          <Section layout="flat" size="s" title="Borderless variant">
            <Pagination aria-label="Pagination: borderless variant"
              variant="borderless"
              currentPage={page}
              totalPages={totalPages}
              totalItems={totalItems}
              pageSize={pageSize}
              onPageChange={setPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setPage(1);
              }}
            />
          </Section>

          <Section layout="flat" size="s" title="Few pages (no ellipsis)">
            <Pagination aria-label="Pagination: few pages (no ellipsis)"
              currentPage={Math.min(page, 5)}
              totalPages={5}
              onPageChange={setPage}
            />
          </Section>
        </div>
      );
    };
    return <Wrapper />;
  },
};

/* ---------------------------------------------------------------------------
   Edge cases
   --------------------------------------------------------------------------- */

export const EdgeCases: PBStory = {
  args: { children: '1' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Section layout="flat" size="s" title="First page (Previous disabled)">
        <Pagination aria-label="Pagination: first page (previous disabled)" currentPage={1} totalPages={20} />
      </Section>
      <Section layout="flat" size="s" title="Last page (Next disabled)">
        <Pagination aria-label="Pagination: last page (next disabled)" currentPage={20} totalPages={20} />
      </Section>
      <Section layout="flat" size="s" title="Middle page (ellipsis both sides)">
        <Pagination aria-label="Pagination: middle page (ellipsis both sides)" currentPage={10} totalPages={20} />
      </Section>
      <Section layout="flat" size="s" title="Single page">
        <Pagination aria-label="Pagination: single page" currentPage={1} totalPages={1} />
      </Section>
    </div>
  ),
};

/* ---------------------------------------------------------------------------
   Use cases (same content as the Figma playground)
   --------------------------------------------------------------------------- */

const gridOf = (min: number): React.CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))`,
  gap: 'var(--dls-spacing-10)',
});

const stack = (gap: 4 | 6 | 10): React.CSSProperties => ({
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

interface Invoice {
  number: string;
  client: string;
  status: string;
  intent: 'success' | 'danger' | 'neutral';
  amount: string;
}

const FIRST_INVOICES: Invoice[] = [
  { number: 'INV-2096', client: 'Northwind Traders', status: 'Paid', intent: 'success', amount: '$1,240' },
  { number: 'INV-2095', client: 'Blue Harbor Studio', status: 'Overdue', intent: 'danger', amount: '$860' },
  { number: 'INV-2094', client: 'Kestrel Logistics', status: 'Draft', intent: 'neutral', amount: '$12,400' },
];

const LAST_INVOICES: Invoice[] = [
  { number: 'INV-2003', client: 'Alder & Finch', status: 'Paid', intent: 'success', amount: '$430' },
  { number: 'INV-2002', client: 'Northwind Traders', status: 'Paid', intent: 'success', amount: '$1,240' },
  { number: 'INV-2001', client: 'Mosaic Labs', status: 'Paid', intent: 'success', amount: '$2,075' },
];

const amountText: React.CSSProperties = {
  fontFamily: 'var(--dls-font-family)',
  fontSize: 'var(--dls-text-m-font-size)',
  lineHeight: 'var(--dls-text-m-line-height)',
  color: 'var(--dls-color-text-primary)',
};

const Invoices = ({ invoices }: { invoices: Invoice[] }) => (
  <div style={stack(4)}>
    {invoices.map(({ number, client, status, intent, amount }) => (
      <div key={number} style={{ display: 'flex', alignItems: 'center', gap: 'var(--dls-spacing-2)' }}>
        <div style={{ flex: 1 }}>
          <Text size="s" title={number} description={client} />
        </div>
        <div style={{ width: 'var(--dls-spacing-20)' }}>
          <Badge variant="soft" size="s" intent={intent}>{status}</Badge>
        </div>
        <div style={{ width: 'var(--dls-spacing-20)', display: 'flex', justifyContent: 'flex-end' }}>
          <span style={amountText}>{amount}</span>
        </div>
      </div>
    ))}
  </div>
);

interface PagesProps {
  name: string;
  start?: number;
  totalItems?: number;
  perPage?: number;
  /** For examples without a page size */
  totalPages?: number;
}

const Pages = ({ name, start = 1, totalItems, perPage = 10, totalPages = 1 }: PagesProps) => {
  const [page, setPage] = useState(start);
  const [size, setSize] = useState(perPage);
  return (
    <Pagination
      aria-label={name}
      currentPage={page}
      totalPages={totalItems ? Math.ceil(totalItems / size) : totalPages}
      totalItems={totalItems}
      pageSize={totalItems ? size : undefined}
      onPageChange={setPage}
      onPageSizeChange={next => {
        setSize(next);
        setPage(1);
      }}
    />
  );
};

const Slides = () => {
  const [step, setStep] = useState(1);
  return <CarouselDots total={4} current={step} onDotClick={setStep} />;
};

export const UseCases: PBStory = {
  args: { children: '1' },
  parameters: { layout: 'padded' },
  render: () => (
    <div style={stack(10)}>
      <div style={gridOf(660)}>
        <UseCase title="Under a table" description="Page size on the left, pages on the right, as wide as the table.">
          <Invoices invoices={FIRST_INVOICES} />
          <Pages name="Invoices" totalItems={96} />
        </UseCase>

        <UseCase title="Last page" description="Next is off, because there is no page after this one.">
          <Invoices invoices={LAST_INVOICES} />
          <Pages name="Oldest invoices" totalItems={96} start={10} />
        </UseCase>

        <UseCase title="Thousands of pages" description="A long number makes its button wider, the others keep their size.">
          <Pages name="Activity log" totalItems={12075} />
        </UseCase>

        <UseCase title="More items per page" description="A bigger page size leaves fewer pages to go through.">
          <Pages name="Contacts" totalItems={96} perPage={50} />
        </UseCase>
      </div>

      <div style={gridOf(420)}>
        <UseCase title="Pages only" description="In a narrow place, leave the page size out.">
          <Pages name="Help articles" totalPages={10} />
        </UseCase>

        <UseCase title="A few pages" description="Up to seven pages show every number.">
          <Pages name="Templates" totalPages={4} start={2} />
        </UseCase>

        <UseCase title="Slides" description="Dots when the steps have no numbers, such as a product tour.">
          <Text size="s" title="Invite your team" description="Add people now, or later from Settings." />
          <Slides />
        </UseCase>
      </div>
    </div>
  ),
};

import React from 'react';
import { ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon, ChevronDown as ChevronDownIcon } from 'lucide-react';
import { List } from '../list-item/List';
import { ListItem } from '../list-item/ListItem';
import './pagination.css';

/* ===========================================================================
   PaginationPage — one page number
   =========================================================================== */

export interface PaginationPageProps {
  /** Whether this is the current page */
  selected?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Click handler */
  onClick?: React.MouseEventHandler;
  /** Page number */
  children?: React.ReactNode;
  className?: string;
}

export const PaginationPage = React.forwardRef<HTMLButtonElement, PaginationPageProps>(
  ({ selected = false, disabled = false, onClick, children, className }, ref) => (
    <button
      ref={ref}
      type="button"
      className={['dls-pagination-page', className].filter(Boolean).join(' ')}
      data-selected={selected ? 'true' : undefined}
      disabled={disabled}
      onClick={onClick}
      aria-current={selected ? 'page' : undefined}
    >
      {children}
    </button>
  ),
);

PaginationPage.displayName = 'PaginationPage';

/* ===========================================================================
   PaginationArrow — Previous or Next
   =========================================================================== */

export type PaginationArrowType = 'previous' | 'next';

export interface PaginationArrowProps {
  /** Direction */
  type?: PaginationArrowType;
  /** Disabled state, for the first or the last page */
  disabled?: boolean;
  /** Click handler */
  onClick?: React.MouseEventHandler;
  className?: string;
}

export const PaginationArrow = React.forwardRef<HTMLButtonElement, PaginationArrowProps>(
  ({ type = 'previous', disabled = false, onClick, className }, ref) => (
    <button
      ref={ref}
      type="button"
      className={['dls-pagination-arrow', className].filter(Boolean).join(' ')}
      data-type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {type === 'previous' && (
        <span className="dls-pagination-arrow__icon"><ChevronLeftIcon /></span>
      )}
      {type === 'previous' ? 'Previous' : 'Next'}
      {type === 'next' && (
        <span className="dls-pagination-arrow__icon"><ChevronRightIcon /></span>
      )}
    </button>
  ),
);

PaginationArrow.displayName = 'PaginationArrow';

/* ===========================================================================
   PaginationItemsPerPage — "Items per page [value ▾] of total"
   =========================================================================== */

export interface PaginationItemsPerPageProps {
  /** Current page size */
  value: number;
  /** Total item count */
  total: number;
  /** Available page size options */
  options?: number[];
  /** Change handler */
  onChange?: (value: number) => void;
  className?: string;
}

export const PaginationItemsPerPage = React.forwardRef<HTMLDivElement, PaginationItemsPerPageProps>(
  ({ value, total, options = [5, 10, 20, 50, 100], onChange, className }, ref) => {
    const [open, setOpen] = React.useState(false);
    const wrapperRef = React.useRef<HTMLDivElement>(null);

    // Close on outside click
    React.useEffect(() => {
      if (!open) return;
      const handler = (e: MouseEvent) => {
        if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      };
      document.addEventListener('mousedown', handler);
      return () => document.removeEventListener('mousedown', handler);
    }, [open]);

    // Close on Escape
    React.useEffect(() => {
      if (!open) return;
      const handler = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false);
      };
      document.addEventListener('keydown', handler);
      return () => document.removeEventListener('keydown', handler);
    }, [open]);

    const handleSelect = (opt: number) => {
      onChange?.(opt);
      setOpen(false);
    };

    return (
      <div
        ref={(node) => {
          (wrapperRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        className={['dls-pagination-items-per-page', className].filter(Boolean).join(' ')}
      >
        <span>Items per page</span>
        <button
          type="button"
          className="dls-pagination-items-per-page__trigger"
          onClick={() => setOpen((o) => !o)}
          aria-label={`Items per page: ${value}`}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          {value}
          <span className="dls-pagination-items-per-page__select-icon" data-open={open || undefined}>
            <ChevronDownIcon />
          </span>
        </button>
        {open && (
          <List className="dls-pagination-items-per-page__dropdown" role="listbox" aria-label="Items per page">
            {options.map((opt) => (
              <ListItem
                key={opt}
                type="text"
                role="option"
                text={String(opt)}
                selected={opt === value}
                onClick={() => handleSelect(opt)}
              />
            ))}
          </List>
        )}
        <span>of {total}</span>
      </div>
    );
  },
);

PaginationItemsPerPage.displayName = 'PaginationItemsPerPage';

/* ===========================================================================
   Pagination — composed full bar
   =========================================================================== */

export interface PaginationProps {
  /** A line on top */
  bordered?: boolean;
  /** Space on the left and right. Turn it off where the content around has none, such as inside a card. */
  padding?: boolean;
  /** Page numbers between Previous and Next. They also hide when the bar is too narrow for them. */
  showPages?: boolean;
  /** Current page (1-based) */
  currentPage: number;
  /** Total number of pages */
  totalPages: number;
  /** Total item count (for PaginationItemsPerPage) */
  totalItems?: number;
  /** Current page size */
  pageSize?: number;
  /** Page size options */
  pageSizeOptions?: number[];
  /** Page change handler */
  onPageChange?: (page: number) => void;
  /** Page size change handler */
  onPageSizeChange?: (size: number) => void;
  className?: string;
  /** Landmark name. Set a unique one when a page has several paginations. */
  'aria-label'?: string;
}

function getPageNumbers(current: number, total: number): (number | 'more')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | 'more')[] = [1];

  if (current > 3) pages.push('more');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push('more');

  pages.push(total);
  return pages;
}

export const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    {
      bordered = true,
      padding = true,
      showPages = true,
      currentPage,
      totalPages,
      totalItems,
      pageSize,
      pageSizeOptions,
      onPageChange,
      onPageSizeChange,
      className,
      'aria-label': ariaLabel = 'Pagination',
    },
    ref,
  ) => {
    const pages = showPages ? getPageNumbers(currentPage, totalPages) : [];

    return (
      <nav
        ref={ref}
        className={['dls-pagination', className].filter(Boolean).join(' ')}
        data-bordered={bordered}
        data-padding={padding}
        aria-label={ariaLabel}
      >
        {totalItems !== undefined && pageSize !== undefined && (
          <PaginationItemsPerPage
            value={pageSize}
            total={totalItems}
            options={pageSizeOptions}
            onChange={onPageSizeChange}
          />
        )}

        <div className="dls-pagination__pages">
          <PaginationArrow
            type="previous"
            disabled={currentPage <= 1}
            onClick={() => onPageChange?.(currentPage - 1)}
          />

          {pages.map((page, i) =>
            page === 'more' ? (
              <span key={`more-${i}`} className="dls-pagination__more" aria-hidden="true">...</span>
            ) : (
              <PaginationPage
                key={page}
                selected={page === currentPage}
                onClick={() => onPageChange?.(page)}
              >
                {page}
              </PaginationPage>
            ),
          )}

          <PaginationArrow
            type="next"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange?.(currentPage + 1)}
          />
        </div>
      </nav>
    );
  },
);

Pagination.displayName = 'Pagination';

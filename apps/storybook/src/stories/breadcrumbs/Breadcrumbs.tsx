import React from 'react';
import {
  ChevronRight as ChevronRightIcon,
  ChevronDown as ChevronDownIcon,
  Ellipsis as EllipsisIcon,
} from 'lucide-react';
import './breadcrumbs.css';

/* ---------------------------------------------------------------------------
   BreadcrumbItem types
   --------------------------------------------------------------------------- */

export interface BreadcrumbItemRegular {
  type?: 'regular';
  label: string;
  href?: string;
  onClick?: React.MouseEventHandler;
}

export interface BreadcrumbItemDropdown {
  type: 'dropdown';
  label: string;
  href?: string;
  /** Opens the menu. Render it with ContextMenu. */
  onClick?: React.MouseEventHandler;
  /** Whether the menu is open, for screen readers. */
  open?: boolean;
}

export interface BreadcrumbItemMore {
  type: 'more';
  /** Opens the menu with the hidden levels. Render it with ContextMenu. */
  onClick?: React.MouseEventHandler;
  /** Whether the menu is open, for screen readers. */
  open?: boolean;
}

export interface BreadcrumbItemCurrent {
  type: 'current';
  label: string;
}

export type BreadcrumbItem =
  | BreadcrumbItemRegular
  | BreadcrumbItemDropdown
  | BreadcrumbItemMore
  | BreadcrumbItemCurrent;

/* ---------------------------------------------------------------------------
   Breadcrumbs component
   --------------------------------------------------------------------------- */

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  /** Custom separator element. Defaults to ChevronRight icon. */
  separator?: React.ReactNode;
  className?: string;
  /** Landmark name. Set a unique one when a page has several breadcrumbs. */
  'aria-label'?: string;
}

export const Breadcrumbs = React.forwardRef<HTMLElement, BreadcrumbsProps>(
  ({ items, separator, className, ...props }, ref) => (
    <nav
      ref={ref}
      aria-label="Breadcrumb"
      className={className}
      {...props}
    >
      <ol className="dls-breadcrumbs">
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <li className="dls-breadcrumbs__item">
              <BreadcrumbItemRenderer item={item} isLast={i === items.length - 1} />
            </li>
            {i < items.length - 1 && (
              <li className="dls-breadcrumbs__item" aria-hidden="true">
                <span className="dls-breadcrumbs__separator">
                  {separator ?? <ChevronRightIcon />}
                </span>
              </li>
            )}
          </React.Fragment>
        ))}
      </ol>
    </nav>
  ),
);

Breadcrumbs.displayName = 'Breadcrumbs';

/* ---------------------------------------------------------------------------
   Item renderer
   --------------------------------------------------------------------------- */

function BreadcrumbItemRenderer({ item, isLast }: { item: BreadcrumbItem; isLast: boolean }) {
  const type = item.type ?? 'regular';

  if (type === 'current') {
    return (
      <span className="dls-breadcrumbs__current" aria-current="page">
        {(item as BreadcrumbItemCurrent).label}
      </span>
    );
  }

  if (type === 'more') {
    return (
      <button
        type="button"
        className="dls-breadcrumbs__more"
        onClick={(item as BreadcrumbItemMore).onClick}
        aria-label="Show more breadcrumbs"
        aria-haspopup="menu"
        aria-expanded={(item as BreadcrumbItemMore).open}
      >
        <EllipsisIcon />
      </button>
    );
  }

  const { label, href, onClick } = item as BreadcrumbItemRegular | BreadcrumbItemDropdown;
  const Tag = href ? 'a' : 'button';
  const linkProps = href ? { href } : { type: 'button' as const };
  const menuProps =
    type === 'dropdown'
      ? { 'aria-haspopup': 'menu' as const, 'aria-expanded': (item as BreadcrumbItemDropdown).open }
      : {};

  return (
    <Tag
      className="dls-breadcrumbs__link"
      onClick={onClick}
      aria-current={isLast ? 'page' : undefined}
      {...linkProps}
      {...menuProps}
    >
      <span>{label}</span>
      {type === 'dropdown' && (
        <span className="dls-breadcrumbs__dropdown-icon">
          <ChevronDownIcon />
        </span>
      )}
    </Tag>
  );
}

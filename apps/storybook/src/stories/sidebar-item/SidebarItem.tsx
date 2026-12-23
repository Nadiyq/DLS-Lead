import React from 'react';
import { ChevronDown as ChevronIcon, MoreHorizontal as EllipsisIcon } from 'lucide-react';
import './sidebar-item.css';
import { BadgeNumber } from '../badge/number/BadgeNumber';
import { BadgeIndicator } from '../badge/indicator/BadgeIndicator';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export type SidebarItemType = 'simple' | 'tree' | 'option' | 'collapsible' | 'big-icon';

export interface SidebarItemProps {
  /** Item type — determines which slots are shown */
  type?: SidebarItemType;
  /** Primary label text */
  text: string;
  /** Secondary text (big-icon type only) */
  secondaryText?: string;
  /** Leading icon slot */
  icon?: React.ReactNode;
  /** Media slot — 32×32 logo/avatar (big-icon type) */
  media?: React.ReactNode;
  /** Show notification indicator dot */
  showIndicator?: boolean;
  /** Number badge value */
  badgeCount?: number;
  /** Whether the item is currently selected / active */
  active?: boolean;
  /** Whether the sidebar is collapsed (icon-only mode) */
  collapsed?: boolean;
  /** Whether a tree/collapsible section is expanded */
  expanded?: boolean;
  /** Whether the item is disabled */
  disabled?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Expand/collapse handler (tree/collapsible) */
  onToggle?: () => void;
  /** Action handler (option type — ellipsis click) */
  onAction?: () => void;
  className?: string;
}

/* ---------------------------------------------------------------------------
   Component
   --------------------------------------------------------------------------- */

export const SidebarItem = React.forwardRef<HTMLDivElement, SidebarItemProps>(
  (
    {
      type = 'simple',
      text,
      secondaryText,
      icon,
      media,
      showIndicator = false,
      badgeCount,
      active = false,
      collapsed = false,
      expanded = true,
      disabled = false,
      onClick,
      onToggle,
      onAction,
      className,
    },
    ref,
  ) => {
    const attrs: Record<string, string | undefined> = {
      'data-type': type,
    };
    if (active) attrs['data-active'] = '';
    if (collapsed) attrs['data-collapsed'] = '';
    if (disabled) attrs['data-disabled'] = '';
    if ((type === 'tree' || type === 'collapsible') && expanded) attrs['data-expanded'] = '';

    // Icon is optional — submenu children typically have no icon
    const iconSlot = icon ?? null;

    const isExpandable = type === 'tree' || type === 'collapsible';

    // With onToggle the chevron is its own button. Without it the chevron is
    // decorative and the main button carries the expanded state.
    const chevron = onToggle ? (
      <button
        type="button"
        className="dls-sidebar-item__chevron"
        onClick={onToggle}
        disabled={disabled}
        aria-label={`${expanded ? 'Collapse' : 'Expand'} ${text}`}
        aria-expanded={expanded}
      >
        <ChevronIcon />
      </button>
    ) : (
      <span className="dls-sidebar-item__chevron" aria-hidden="true">
        <ChevronIcon />
      </span>
    );

    return (
      <div
        ref={ref}
        className={['dls-sidebar-item', className].filter(Boolean).join(' ')}
        {...attrs}
      >
        {/* Tree type: leading chevron */}
        {type === 'tree' && !collapsed && chevron}

        {/* Main control — its ::after covers the whole row as the hit area */}
        <button
          type="button"
          className="dls-sidebar-item__main"
          onClick={onClick}
          disabled={disabled}
          aria-current={active ? 'page' : undefined}
          aria-expanded={isExpandable && !collapsed && !onToggle ? expanded : undefined}
          aria-label={collapsed ? text : undefined}
        >
          {/* Icon or media — only render if we have content */}
          {type === 'big-icon' ? (
            (media || iconSlot) && (
              <span className="dls-sidebar-item__media">
                {media || iconSlot}
              </span>
            )
          ) : (
            iconSlot && (
              <span className="dls-sidebar-item__icon">
                {iconSlot}
              </span>
            )
          )}

          {/* Indicator dot */}
          {showIndicator && (
            <BadgeIndicator
              size="xs"
              intent="danger"
              className="dls-sidebar-item__indicator"
            />
          )}

          {/* Text content */}
          {type === 'big-icon' ? (
            <span className="dls-sidebar-item__text-group">
              <span className="dls-sidebar-item__primary-text">{text}</span>
              {secondaryText && (
                <span className="dls-sidebar-item__secondary-text">{secondaryText}</span>
              )}
            </span>
          ) : (
            <span className="dls-sidebar-item__text">{text}</span>
          )}

          {/* Number badge */}
          {badgeCount !== undefined && badgeCount > 0 && (
            <BadgeNumber
              value={badgeCount}
              variant="soft"
              intent="neutral"
              size="s"
              className="dls-sidebar-item__badge"
            />
          )}
        </button>

        {/* Option type: ellipsis action */}
        {type === 'option' && !collapsed && (
          <button
            type="button"
            className="dls-sidebar-item__action"
            onClick={onAction}
            disabled={disabled}
            aria-label={`More options for ${text}`}
          >
            <EllipsisIcon />
          </button>
        )}

        {/* Collapsible / big-icon: trailing chevron */}
        {(type === 'collapsible' || type === 'big-icon') && !collapsed && chevron}
      </div>
    );
  },
);

SidebarItem.displayName = 'SidebarItem';

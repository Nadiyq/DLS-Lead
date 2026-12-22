import React from 'react';
import { ChevronRight as ChevronRightIcon } from 'lucide-react';
import './context-menu.css';
import { ListItem } from '../list-item/ListItem';
import { Kbd, KbdGroup } from '../kbd/Kbd';

/* ---------------------------------------------------------------------------
   Types
   --------------------------------------------------------------------------- */

export interface ContextMenuProps {
  children: React.ReactNode;
  className?: string;
}

export interface ContextMenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Leading icon slot */
  icon?: React.ReactNode;
  /** Item label */
  label: string;
  /** Keyboard shortcut keys (rendered via Kbd component) */
  shortcut?: string[];
}

export interface ContextMenuSubmenuProps {
  /** Trigger item icon */
  icon?: React.ReactNode;
  /** Trigger item label */
  label: string;
  /** Submenu content */
  children: React.ReactNode;
}

export interface ContextMenuLabelProps {
  children: React.ReactNode;
}

/* ---------------------------------------------------------------------------
   ContextMenu — wraps List with menu role + shadow
   --------------------------------------------------------------------------- */

export const ContextMenu = React.forwardRef<HTMLDivElement, ContextMenuProps>(
  ({ children, className }, ref) => (
    <div
      ref={ref}
      className={['dls-context-menu', className].filter(Boolean).join(' ')}
      role="menu"
    >
      {children}
    </div>
  ),
);

ContextMenu.displayName = 'ContextMenu';

/* ---------------------------------------------------------------------------
   ContextMenuItem — wraps ListItem with-slots + Kbd shortcut
   --------------------------------------------------------------------------- */

export const ContextMenuItem = React.forwardRef<HTMLButtonElement, ContextMenuItemProps>(
  ({ icon, label, shortcut, className, ...rest }, ref) => {
    const shortcutSlot = shortcut && shortcut.length > 0 ? (
      <KbdGroup>
        {shortcut.map((key) => (
          <Kbd key={key}>{key}</Kbd>
        ))}
      </KbdGroup>
    ) : undefined;

    return (
      <ListItem
        ref={ref as React.Ref<HTMLDivElement>}
        type="with-slots"
        role="menuitem"
        text={label}
        iconStart={icon}
        slotRight={shortcutSlot}
        onClick={rest.onClick}
        className={className}
      />
    );
  },
);

ContextMenuItem.displayName = 'ContextMenuItem';

/* ---------------------------------------------------------------------------
   ContextMenuSubmenu — item that reveals a nested menu on hover/keyboard
   --------------------------------------------------------------------------- */

export const ContextMenuSubmenu: React.FC<ContextMenuSubmenuProps> = ({
  icon,
  label,
  children,
}) => {
  const [open, setOpen] = React.useState(false);
  const submenuRef = React.useRef<HTMLDivElement>(null);

  const openSubmenu = React.useCallback(() => setOpen(true), []);
  const closeSubmenu = React.useCallback(() => setOpen(false), []);

  /* Focus the first focusable item inside the submenu after it opens */
  React.useEffect(() => {
    if (open && submenuRef.current) {
      const first = submenuRef.current.querySelector<HTMLElement>(
        'button, [tabindex]:not([tabindex="-1"])',
      );
      first?.focus();
    }
  }, [open]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowRight' && !open) {
        e.preventDefault();
        openSubmenu();
      } else if ((e.key === 'ArrowLeft' || e.key === 'Escape') && open) {
        e.preventDefault();
        e.stopPropagation();
        closeSubmenu();
        /* Return focus to the trigger */
        const trigger = (e.currentTarget as HTMLElement).querySelector<HTMLElement>(
          'button, [tabindex]:not([tabindex="-1"])',
        );
        trigger?.focus();
      }
    },
    [open, openSubmenu, closeSubmenu],
  );

  return (
    <div
      className="dls-context-menu__submenu"
      onMouseEnter={openSubmenu}
      onMouseLeave={closeSubmenu}
      onKeyDown={handleKeyDown}
    >
      <ListItem
        type="with-slots"
        role="menuitem"
        text={label}
        iconStart={icon}
        iconEnd={<ChevronRightIcon />}
        aria-haspopup="menu"
        aria-expanded={open}
      />

      {open && (
        <div className="dls-context-menu__submenu-content" ref={submenuRef}>
          <ContextMenu>{children}</ContextMenu>
        </div>
      )}
    </div>
  );
};

ContextMenuSubmenu.displayName = 'ContextMenuSubmenu';

/* ---------------------------------------------------------------------------
   ContextMenuDivider — wraps ListItem divider type
   --------------------------------------------------------------------------- */

export const ContextMenuDivider: React.FC = () => (
  <ListItem type="divider" role="separator" />
);

ContextMenuDivider.displayName = 'ContextMenuDivider';

/* ---------------------------------------------------------------------------
   ContextMenuLabel — wraps ListItem label type
   --------------------------------------------------------------------------- */

export const ContextMenuLabel: React.FC<ContextMenuLabelProps> = ({ children }) => (
  <ListItem type="label" text={typeof children === 'string' ? children : undefined} />
);

ContextMenuLabel.displayName = 'ContextMenuLabel';

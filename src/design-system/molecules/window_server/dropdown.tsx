import type { ReactNode } from 'react';

import { useLiquidGlass } from '#/desktop/glass.ts';

export type MenuEntry =
    | 'separator'
    | { header: string }
    | { label: string; action?: () => void; shortcut?: string; disabled?: boolean; checked?: boolean; icon?: ReactNode };

interface DropdownProps {
    entries: MenuEntry[];
    align?: 'left' | 'right';
    onClose: () => void;
}

export const Dropdown = ({ entries, align = 'left', onClose }: DropdownProps) => {
    const ref = useLiquidGlass<HTMLDivElement>({ radius: 14, bevel: 10, scale: 18 });

    return <div className={`menu-dropdown ${align}`} role="menu" ref={ref}>
        {entries.map((entry, i) => {
            if (entry === 'separator') return <div className="menu-dropdown-separator" key={i} role="separator" />;
            if ('header' in entry) return <div className="menu-dropdown-header" key={i}>{entry.header}</div>;

            const disabled = entry.disabled || !entry.action;
            return (
                <button
                    type="button"
                    role="menuitem"
                    key={i}
                    className={`menu-dropdown-item ${disabled ? 'disabled' : ''}`}
                    disabled={entry.disabled}
                    onClick={() => {
                        if (disabled) return;
                        onClose();
                        entry.action?.();
                    }}
                >
                    <span className="menu-dropdown-check">{entry.checked ? '✓' : ''}</span>
                    {entry.icon && <span className="menu-dropdown-icon">{entry.icon}</span>}
                    <span className="menu-dropdown-label">{entry.label}</span>
                    {entry.shortcut && <span className="menu-dropdown-shortcut">{entry.shortcut}</span>}
                </button>
            );
        })}
    </div>;
};

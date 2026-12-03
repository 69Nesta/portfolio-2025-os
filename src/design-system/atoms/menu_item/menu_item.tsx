import './style.scss'

export interface MenuProps {
    label: string;
    primary?: boolean;
    active?: boolean;
    onClick?: () => void;
    onMouseEnter?: () => void;
}

export const MenuItem = ({label, primary = false, active = false, onClick, onMouseEnter}: MenuProps) => {
    return <button type="button"
                   className={`window_menu_item unselectable ${primary ? 'primary' : ''} ${active ? 'active' : ''}`}
                   onClick={onClick} onMouseEnter={onMouseEnter}>
        {label}
    </button>
};

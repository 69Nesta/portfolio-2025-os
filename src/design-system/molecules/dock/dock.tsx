import { AppIcon } from '@atoms/app_icon/app_icon.tsx'
import type { ProjectIcon } from '#/data/projects.ts';

import './style.scss'

export interface DockItem {
    id: string;
    label: string;
    icon: ProjectIcon;
    active: boolean;
    onClick: () => void;
}

export interface DockProps {
    groups: DockItem[][];
}

export const Dock = ({groups}: DockProps) => {
    let index = 0;

    return <nav className="dock">
            <div className="dock-bg"></div>
            <div className="dock-apps">
                {groups.map((group, iG) =>
                    <div className='apps-group' key={iG}>
                        {group.map((item) =>
                            <AppIcon key={item.id} index={index++} label={item.label} icon={item.icon}
                                     active={item.active} onClick={item.onClick}/>)}
                    </div>)}
            </div>
        </nav>
};

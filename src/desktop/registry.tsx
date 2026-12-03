import type { ReactNode } from 'react';
import type { TFunction } from 'i18next';

import type { WindowKind } from '@molecules/app/app.tsx';
import { Finder } from '@molecules/finder/finder.tsx';
import { Terminal } from '@molecules/terminal/terminal.tsx';
import { Contact } from '@molecules/contact/contact.tsx';
import { About } from '@molecules/about/about.tsx';
import { ComingSoon } from '@molecules/coming_soon/coming_soon.tsx';
import { ProjectView } from '@molecules/project_view/project_view.tsx';
import { getProject, type ProjectIcon } from '#/data/projects.ts';
import type { WindowId } from './DesktopContext.tsx';

import FolderIcon from '@atoms/app_icon/icons/Folder.png';
import TerminalIcon from '@atoms/app_icon/icons/Terminal.png';
import ContactIcon from '@atoms/app_icon/icons/Contact.png';
import DocumentIcon from '@atoms/app_icon/icons/Documents.png';

export const appIcons = {
    projects: { src: FolderIcon, bleed: true },
    terminal: { src: TerminalIcon },
    contact: { src: ContactIcon },
    cv: { src: DocumentIcon },
} satisfies Record<string, ProjectIcon>;

export const projectSlug = (id: WindowId) => (id.startsWith('project:') ? id.slice('project:'.length) : null);

export const windowLabel = (id: WindowId, t: TFunction): string => {
    const slug = projectSlug(id);
    if (slug) return getProject(slug)?.name ?? slug;
    return t(`apps.${id}`);
};

interface WindowDef {
    kind: WindowKind;
    content: ReactNode;
    className?: string;
    fullscreen?: boolean;
}

export const windowDef = (id: WindowId): WindowDef => {
    const slug = projectSlug(id);
    if (slug) return { kind: 'project', content: <ProjectView slug={slug} />, fullscreen: true };

    switch (id) {
        case 'projects':
            return { kind: 'contact', content: <Finder />, className: 'app-finder' };
        case 'terminal':
            return { kind: 'application', content: <Terminal /> };
        case 'contact':
            return { kind: 'contact', content: <Contact /> };
        case 'cv':
            return { kind: 'application', content: <ComingSoon />, className: 'app-cv' };
        case 'about':
        default:
            return { kind: 'application', content: <About />, className: 'app-about' };
    }
};

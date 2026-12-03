import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Toaster } from 'react-hot-toast';

import { WindowServer } from '@molecules/window_server/window_server.tsx';
import { Dock, type DockItem } from '@molecules/dock/dock.tsx';
import { App } from '@molecules/app/app.tsx';
import { Spotlight } from '@molecules/spotlight/spotlight.tsx';
import { LockScreen, OffScreen } from '@molecules/screens/screens.tsx';

import { DesktopProvider, useDesktop, type WindowId } from '#/desktop/DesktopContext.tsx';
import { appIcons, windowDef, windowLabel } from '#/desktop/registry.tsx';
import { dockProjects, getProject } from '#/data/projects.ts';

import '@css/App.scss'

const useDockGroups = (): DockItem[][] => {
    const { t } = useTranslation();
    const desktop = useDesktop();

    const item = (id: WindowId, label: string, icon: DockItem['icon']): DockItem => ({
        id, label, icon, active: desktop.isOpen(id), onClick: () => desktop.activate(id),
    });

    return [
        [
            item('projects', t('apps.projects'), appIcons.projects),
            ...dockProjects.map((slug) => {
                const project = getProject(slug)!;
                return item(`project:${slug}`, project.name, project.icon);
            }),
        ],
        [
            item('terminal', t('apps.terminal'), appIcons.terminal),
            // Like macOS: running apps that are not pinned get a temporary icon
            ...desktop.windows
                .filter((w) => w.id.startsWith('project:') && !dockProjects.includes(w.id.slice('project:'.length)))
                .sort((a, b) => a.slot - b.slot)
                .map((w) => {
                    const project = getProject(w.id.slice('project:'.length))!;
                    return item(w.id, project.name, project.icon);
                }),
        ],
        [
            item('contact', t('apps.contact'), appIcons.contact),
            item('cv', t('apps.cv'), appIcons.cv),
        ],
    ];
};

/** Rubber-band selection on the empty desktop, like Finder. */
const SelectionZone = () => {
    const zoneRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let start: { x: number; y: number } | null = null;

        const onDown = (e: MouseEvent) => {
            if (!(e.target as HTMLElement).classList.contains('apps-container')) return;
            e.preventDefault();
            start = { x: e.pageX, y: e.pageY };
            if (zoneRef.current) zoneRef.current.style.display = 'flex';
        };
        const onMove = (e: MouseEvent) => {
            const zone = zoneRef.current;
            if (!start || !zone) return;
            zone.style.left = `${Math.min(start.x, e.pageX)}px`;
            zone.style.top = `${Math.min(start.y, e.pageY)}px`;
            zone.style.width = `${Math.abs(e.pageX - start.x)}px`;
            zone.style.height = `${Math.abs(e.pageY - start.y)}px`;
        };
        const onUp = () => {
            start = null;
            if (zoneRef.current)
                Object.assign(zoneRef.current.style, { display: 'none', left: '0', top: '0', width: '0', height: '0' });
        };

        document.addEventListener('mousedown', onDown);
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
        return () => {
            document.removeEventListener('mousedown', onDown);
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
        };
    }, []);

    return <div id="select-zone" ref={zoneRef}></div>;
};

const Desktop = () => {
    const { t } = useTranslation();
    const desktop = useDesktop();
    const dockGroups = useDockGroups();

    // ⌘K / Ctrl+K opens Spotlight, Escape closes it
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                desktop.setSpotlight(!desktop.spotlight);
            } else if (e.key === 'Escape' && desktop.spotlight) {
                desktop.setSpotlight(false);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [desktop]);

    return <div id="app">
        <WindowServer />

        <main className="apps-container">
            {desktop.windows.map((w) => {
                const def = windowDef(w.id);
                return <App
                    key={w.id}
                    label={windowLabel(w.id, t)}
                    uniqueKey={w.id.replace(':', '-')}
                    kind={def.kind}
                    className={def.className}
                    fullscreen={def.fullscreen}
                    minimized={w.minimized}
                    focused={w.id === desktop.focusedId}
                    zIndex={w.z}
                    slot={w.slot}
                    onFocus={() => w.id !== desktop.focusedId && desktop.open(w.id)}
                    onClose={() => desktop.close(w.id)}
                    onMinimize={() => desktop.minimize(w.id)}
                >
                    {def.content}
                </App>;
            })}
        </main>

        <SelectionZone />

        <Dock groups={dockGroups} />

        {desktop.spotlight && <Spotlight />}
        {desktop.screen === 'locked' && <LockScreen />}
        {desktop.screen === 'off' && <OffScreen />}

        <Toaster position="top-center" containerStyle={{ top: 36 }} toastOptions={{
            duration: 1800,
            style: { fontSize: 13, borderRadius: 10, background: 'rgba(40,40,40,0.9)', color: '#fff', backdropFilter: 'blur(20px)' },
        }} />
    </div>;
};

function MacOS() {
    return <DesktopProvider>
        <Desktop />
    </DesktopProvider>;
}

export default MacOS

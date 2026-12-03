import { ReactNode, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { InputSourceBadge, MenuIcon, type MenuIconType } from '@atoms/menu_icon/menu_icon.tsx';
import { MenuItem } from '@atoms/menu_item/menu_item.tsx';
import { Dropdown, type MenuEntry } from './dropdown.tsx';
import { ControlCenter } from './control_center.tsx';

import { useDesktop } from '#/desktop/DesktopContext.tsx';
import { windowLabel } from '#/desktop/registry.tsx';
import { copyToClipboard, modKey, openUrl, toggleFullscreen, useFullscreen } from '#/desktop/utils.ts';
import { dockProjects, getProject, EMAIL, GITHUB_URL, LINKEDIN_URL, REPO_URL } from '#/data/projects.ts';
import { currentLanguage, LANGUAGES, setLanguage } from '#/i18n/index.ts';

import './style.scss'

type MenuId = 'apple' | 'app' | 'file' | 'edit' | 'view' | 'go' | 'window' | 'help'
    | 'input' | 'wifi' | 'users' | 'settings' | 'date';

export const WindowServer = () => {
    const { t, i18n } = useTranslation();
    const desktop = useDesktop();
    const fullscreen = useFullscreen();
    const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
    const barRef = useRef<HTMLDivElement>(null);

    // Close on click outside or Escape
    useEffect(() => {
        if (!openMenu) return;
        const onDown = (e: MouseEvent) => {
            if (!barRef.current?.contains(e.target as Node)) setOpenMenu(null);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpenMenu(null);
        };
        document.addEventListener('mousedown', onDown);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDown);
            document.removeEventListener('keydown', onKey);
        };
    }, [openMenu]);

    const focused = desktop.focusedId;
    const appName = focused ? windowLabel(focused, t) : t('apps.desktop');
    const lang = currentLanguage();

    const toggle = (id: MenuId) => setOpenMenu((cur) => (cur === id ? null : id));
    // Like macOS: once a menu is open, hovering another title switches to it
    const hover = (id: MenuId) => setOpenMenu((cur) => (cur ? id : cur));

    const languageEntries: MenuEntry[] = LANGUAGES.map((lng) => ({
        label: t(`lang.${lng}`, { lng }),
        icon: <InputSourceBadge lang={lng}/>,
        checked: lang === lng,
        action: () => setLanguage(lng),
    }));

    const menus: { id: MenuId; label: string; primary?: boolean; entries: MenuEntry[] }[] = [
        {
            id: 'app',
            label: appName,
            primary: true,
            entries: focused
                ? [
                    { label: t('menu.aboutApp', { app: appName }), action: () => desktop.open('about') },
                    'separator',
                    { label: t('menu.hideApp', { app: appName }), action: () => desktop.minimize(focused) },
                    { label: t('menu.hideOthers'), action: () => desktop.minimizeOthers(focused) },
                    'separator',
                    { label: t('menu.quitApp', { app: appName }), action: () => desktop.close(focused) },
                ]
                : [
                    { label: t('menu.aboutPortfolio'), action: () => desktop.open('about') },
                    'separator',
                    { label: t('menu.bringAllToFront'), action: desktop.restoreAll, disabled: !desktop.windows.length },
                ],
        },
        {
            id: 'file',
            label: t('menu.file'),
            entries: [
                { label: t('menu.newTerminal'), action: () => desktop.open('terminal') },
                { label: t('menu.openProject'), action: () => desktop.setSpotlight(true), shortcut: `${modKey}K` },
                'separator',
                { label: t('menu.downloadCv'), action: () => desktop.open('cv') },
                'separator',
                { label: t('menu.closeWindow'), action: () => focused && desktop.close(focused), disabled: !focused },
            ],
        },
        {
            id: 'edit',
            label: t('menu.edit'),
            entries: [
                { label: t('menu.copyEmail'), action: () => copyToClipboard(EMAIL) },
                { label: t('menu.copyLink'), action: () => copyToClipboard(window.location.origin) },
            ],
        },
        {
            id: 'view',
            label: t('menu.view'),
            entries: [
                { label: fullscreen ? t('menu.exitFullscreen') : t('menu.enterFullscreen'), action: () => toggleFullscreen() },
            ],
        },
        {
            id: 'go',
            label: t('menu.go'),
            entries: [
                { label: t('menu.allProjects'), action: () => desktop.open('projects') },
                ...dockProjects.map((slug) => ({
                    label: getProject(slug)!.name,
                    action: () => desktop.openProject(slug),
                })),
                'separator',
                { label: t('apps.terminal'), action: () => desktop.open('terminal') },
                { label: t('apps.contact'), action: () => desktop.open('contact') },
                'separator',
                { label: t('menu.github'), action: () => openUrl(GITHUB_URL) },
                { label: t('menu.linkedin'), action: () => openUrl(LINKEDIN_URL) },
            ],
        },
        {
            id: 'window',
            label: t('menu.window'),
            entries: [
                { label: t('menu.minimize'), action: () => focused && desktop.minimize(focused), disabled: !focused },
                { label: t('menu.minimizeAll'), action: desktop.minimizeAll, disabled: !desktop.windows.length },
                { label: t('menu.bringAllToFront'), action: desktop.restoreAll, disabled: !desktop.windows.length },
                { label: t('menu.closeAll'), action: desktop.closeAll, disabled: !desktop.windows.length },
                'separator',
                ...(desktop.windows.length
                    ? [...desktop.windows].sort((a, b) => a.slot - b.slot).map((w) => ({
                        label: windowLabel(w.id, t),
                        checked: w.id === focused,
                        action: () => desktop.open(w.id),
                    }))
                    : [{ label: t('menu.noWindow'), disabled: true }]),
            ],
        },
        {
            id: 'help',
            label: t('menu.help'),
            entries: [
                { label: t('menu.terminalHelp'), action: () => desktop.runInTerminal('help') },
                { label: t('menu.contactMe'), action: () => desktop.open('contact') },
                'separator',
                { label: t('menu.sourceCode'), action: () => openUrl(REPO_URL) },
            ],
        },
    ];

    const appleEntries: MenuEntry[] = [
        { label: t('menu.aboutPortfolio'), action: () => desktop.open('about') },
        'separator',
        { label: t('menu.sourceCode'), action: () => openUrl(REPO_URL) },
        'separator',
        { label: t('menu.restart'), action: () => window.location.reload() },
        { label: t('menu.shutdown'), action: () => desktop.setScreen('off') },
        'separator',
        { label: t('menu.lock'), action: () => desktop.setScreen('locked') },
    ];

    const status: { id: MenuId | 'spotlight'; type: MenuIconType; label: string; panel?: ReactNode }[] = [
        {
            id: 'input', type: 'input', label: t('lang.label'),
            panel: <Dropdown align="right" onClose={() => setOpenMenu(null)} entries={languageEntries} />,
        },
        {
            id: 'wifi', type: 'wifi', label: t('status.wifi'),
            panel: <Dropdown align="right" onClose={() => setOpenMenu(null)} entries={[
                { header: `${t('status.wifi')} — ${t('status.wifiOn')}` },
                { label: t('status.network'), checked: true },
            ]} />,
        },
        { id: 'spotlight', type: 'spotlight', label: t('status.spotlight') },
        {
            id: 'users', type: 'users', label: t('status.user'),
            panel: <Dropdown align="right" onClose={() => setOpenMenu(null)} entries={[
                { header: `${t('status.user')} · ${t('status.role')}` },
                'separator',
                { label: t('apps.contact'), action: () => desktop.open('contact') },
                { label: t('menu.copyEmail'), action: () => copyToClipboard(EMAIL) },
                { label: t('menu.github'), action: () => openUrl(GITHUB_URL) },
                { label: t('menu.linkedin'), action: () => openUrl(LINKEDIN_URL) },
                'separator',
                { label: t('menu.lock'), action: () => desktop.setScreen('locked') },
            ]} />,
        },
        {
            id: 'settings', type: 'settings', label: t('status.controlCenter'),
            panel: <ControlCenter fullscreen={fullscreen} />,
        },
        {
            id: 'date', type: 'date', label: 'date',
            panel: <Dropdown align="right" onClose={() => setOpenMenu(null)} entries={[
                { header: new Date().toLocaleDateString(i18n.resolvedLanguage, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) },
            ]} />,
        },
    ];

    return <div className="window-server" ref={barRef}>
        <div className="window-server-left">
            <div className="menu-anchor">
                <MenuIcon type="apple" label="Apple" active={openMenu === 'apple'}
                          onClick={() => toggle('apple')} onMouseEnter={() => hover('apple')}/>
                {openMenu === 'apple' && <Dropdown entries={appleEntries} onClose={() => setOpenMenu(null)}/>}
            </div>

            {menus.map((menu) =>
                <div className="menu-anchor" key={menu.id}>
                    <MenuItem label={menu.label} primary={menu.primary} active={openMenu === menu.id}
                              onClick={() => toggle(menu.id)} onMouseEnter={() => hover(menu.id)}/>
                    {openMenu === menu.id && <Dropdown entries={menu.entries} onClose={() => setOpenMenu(null)}/>}
                </div>
            )}
        </div>

        <div className="window-server-right">
            {status.map((item) =>
                <div className="menu-anchor" key={item.id}>
                    <MenuIcon type={item.type} label={item.label} active={openMenu === item.id}
                              onClick={() => item.id === 'spotlight'
                                  ? (setOpenMenu(null), desktop.setSpotlight(true))
                                  : toggle(item.id)}
                              onMouseEnter={() => item.id !== 'spotlight' && hover(item.id)}/>
                    {openMenu === item.id && item.panel}
                </div>
            )}
        </div>
    </div>
}

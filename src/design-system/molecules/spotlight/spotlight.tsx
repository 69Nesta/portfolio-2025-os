import { KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import './style.scss';

import { ProjectIcon } from '@atoms/project_icon/project_icon.tsx';
import { projects, GITHUB_URL, LINKEDIN_URL, EMAIL, type ProjectIcon as Icon } from '#/data/projects.ts';
import { getProjectText, toggleLanguage } from '#/i18n/index.ts';
import { useDesktop } from '#/desktop/DesktopContext.tsx';
import { appIcons } from '#/desktop/registry.tsx';
import { copyToClipboard, openUrl } from '#/desktop/utils.ts';
import { useLiquidGlass } from '#/desktop/glass.ts';

interface Result {
    id: string;
    group: 'projects' | 'apps' | 'actions' | 'links';
    title: string;
    subtitle?: string;
    icon: Icon;
    keywords: string;
    run: () => void;
}

const glyph = (g: string, from = '#8e8e93', to = '#48484a'): Icon => ({ glyph: g, from, to });

export const Spotlight = () => {
    const { t } = useTranslation();
    const desktop = useDesktop();
    const [query, setQuery] = useState('');
    const [selected, setSelected] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const glassRef = useLiquidGlass<HTMLDivElement>({ radius: 26, bevel: 16, scale: 24 });

    useEffect(() => inputRef.current?.focus(), []);

    const all = useMemo<Result[]>(() => [
        ...projects.map((p) => {
            const text = getProjectText(p.slug);
            return {
                id: `p-${p.slug}`, group: 'projects' as const, title: p.name, subtitle: text?.subtitle, icon: p.icon,
                keywords: [p.slug, text?.summary, ...p.tags].join(' '),
                run: () => desktop.openProject(p.slug),
            };
        }),
        { id: 'a-projects', group: 'apps', title: t('apps.projects'), icon: appIcons.projects, keywords: 'finder projets projects', run: () => desktop.open('projects') },
        { id: 'a-terminal', group: 'apps', title: t('apps.terminal'), icon: appIcons.terminal, keywords: 'shell zsh console', run: () => desktop.open('terminal') },
        { id: 'a-contact', group: 'apps', title: t('apps.contact'), icon: appIcons.contact, keywords: 'email mail', run: () => desktop.open('contact') },
        { id: 'a-about', group: 'apps', title: t('menu.aboutPortfolio'), icon: glyph('💻'), keywords: 'about a propos', run: () => desktop.open('about') },
        { id: 'x-lang', group: 'actions', title: t('spotlight.switchLang'), icon: glyph('🌐', '#64d2ff', '#0a84ff'), keywords: 'langue language english français fr en', run: () => toggleLanguage() },
        { id: 'x-email', group: 'actions', title: t('menu.copyEmail'), subtitle: EMAIL, icon: glyph('✉️', '#64d2ff', '#0a84ff'), keywords: 'email mail copy copier', run: () => copyToClipboard(EMAIL) },
        { id: 'l-cv', group: 'links', title: t('apps.cv'), icon: appIcons.cv, keywords: 'cv resume pdf', run: () => desktop.open('cv') },
        { id: 'l-github', group: 'links', title: 'GitHub', subtitle: 'github.com/69Nesta', icon: glyph('🐙', '#6e7681', '#161b22'), keywords: 'code repo', run: () => openUrl(GITHUB_URL) },
        { id: 'l-linkedin', group: 'links', title: 'LinkedIn', subtitle: 'linkedin.com/in/romeo-petit', icon: glyph('in', '#0a66c2', '#004182'), keywords: 'linkedin', run: () => openUrl(LINKEDIN_URL) },
    ], [desktop, t]);

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return all.filter((r) => r.group !== 'projects' || ['cuterstik', 'pakman', 'flyin', 'whatsweb'].includes(r.id.slice(2)));
        return all.filter((r) => `${r.title} ${r.subtitle ?? ''} ${r.keywords}`.toLowerCase().includes(q));
    }, [all, query]);


    const close = () => desktop.setSpotlight(false);
    const choose = (r: Result | undefined) => {
        if (!r) return;
        close();
        r.run();
    };

    const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelected((s) => Math.min(results.length - 1, s + 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelected((s) => Math.max(0, s - 1));
        } else if (e.key === 'Enter') choose(results[selected]);
    };

    const groups = (['projects', 'apps', 'actions', 'links'] as const)
        .map((g) => ({ g, items: results.filter((r) => r.group === g) }))
        .filter(({ items }) => items.length);

    return (
        <div className="spotlight-backdrop" onMouseDown={close}>
            <div className="spotlight" ref={glassRef} onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKeyDown} role="dialog" aria-label={t('spotlight.placeholder')}>
                <div className="spotlight-input">
                    <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden>
                        <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.3" />
                        <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    <input ref={inputRef} value={query} onChange={(e) => {
                        setQuery(e.target.value);
                        setSelected(0);
                    }} placeholder={t('spotlight.placeholder')} />
                </div>

                <div className="spotlight-results">
                    {results.length === 0 && <div className="spotlight-empty">{t('spotlight.noResult')}</div>}
                    {groups.map(({ g, items }) => (
                        <div key={g}>
                            <div className="spotlight-group">{t(`spotlight.${g}`)}</div>
                            {items.map((r) => {
                                const index = results.indexOf(r);
                                return (
                                    <button
                                        type="button"
                                        key={r.id}
                                        className={`spotlight-item ${index === selected ? 'selected' : ''}`}
                                        onMouseEnter={() => setSelected(index)}
                                        onClick={() => choose(r)}
                                    >
                                        <ProjectIcon icon={r.icon} alt="" size={26} />
                                        <span className="spotlight-item-title">{r.title}</span>
                                        {r.subtitle && <span className="spotlight-item-sub">{r.subtitle}</span>}
                                    </button>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

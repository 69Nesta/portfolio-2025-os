import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import './style.scss';

import { ProjectIcon } from '@atoms/project_icon/project_icon.tsx';
import { isArchived, projects, type Project } from '#/data/projects.ts';
import { getProjectText } from '#/i18n/index.ts';
import { useDesktop } from '#/desktop/DesktopContext.tsx';

type Filter = 'all' | 'perso' | 'school' | 'archives';

const filters: { id: Filter; icon: string; match: (p: Project) => boolean }[] = [
    { id: 'all', icon: '🗂', match: () => true },
    { id: 'perso', icon: '💻', match: (p) => p.category === 'perso' && !isArchived(p) },
    { id: 'school', icon: '🎓', match: (p) => p.category === '42' },
    { id: 'archives', icon: '🗄', match: (p) => isArchived(p) },
];

export const Finder = () => {
    const { t } = useTranslation();
    const { openProject } = useDesktop();
    const [filter, setFilter] = useState<Filter>('all');
    const [query, setQuery] = useState('');

    const current = filters.find((f) => f.id === filter)!;

    const list = useMemo(() => {
        const q = query.trim().toLowerCase();
        return projects
            .filter(current.match)
            .filter((p) => {
                if (!q) return true;
                const text = getProjectText(p.slug);
                return [p.name, text?.subtitle, text?.summary, ...p.tags]
                    .some((v) => v?.toLowerCase().includes(q));
            });
        // t is a dependency so the search follows the language
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [current, query, t]);

    return (
        <div className="finder">
            <aside className="finder-sidebar">
                <div className="finder-sidebar-title">{t('finder.favorites')}</div>
                <ul>
                    {filters.map((f) => (
                        <li key={f.id}>
                            <button
                                type="button"
                                className={f.id === filter ? 'active' : ''}
                                onClick={() => setFilter(f.id)}
                            >
                                <span className="finder-sidebar-icon">{f.icon}</span>
                                {t(`finder.${f.id}`)}
                                <span className="finder-sidebar-count">{projects.filter(f.match).length}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </aside>

            <div className="finder-main">
                <div className="finder-toolbar">
                    <h2>{t(`finder.${filter}`)}</h2>
                    <label className="finder-search">
                        <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden>
                            <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.4" />
                            <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                        <input
                            type="search"
                            value={query}
                            placeholder={t('finder.search')}
                            onChange={(e) => setQuery(e.target.value)}
                            onMouseDown={(e) => e.stopPropagation()}
                        />
                    </label>
                </div>

                <div className="finder-grid">
                    {list.length === 0 && <div className="finder-empty">{t('finder.empty')}</div>}
                    {list.map((p) => {
                        const text = getProjectText(p.slug);
                        return (
                            <button
                                type="button"
                                className="finder-item"
                                key={p.slug}
                                onClick={() => openProject(p.slug)}
                                title={text?.summary}
                            >
                                <ProjectIcon icon={p.icon} alt={p.name} size={64} />
                                <span className="finder-item-name">{p.name}</span>
                                <span className="finder-item-sub">{text?.subtitle}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="finder-status">{t('finder.items', { count: list.length })}</div>
            </div>
        </div>
    );
};

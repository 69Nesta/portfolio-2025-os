import { useTranslation } from 'react-i18next';

import './style.scss';
import { REPO_URL } from '#/data/projects.ts';
import { openUrl } from '#/desktop/utils.ts';

const STACK = ['React', 'TypeScript', 'Vite', 'GSAP', 'i18next', 'SCSS'];

export const About = () => {
    const { t } = useTranslation();

    return (
        <div className="about">
            <div className="about-logo" aria-hidden>
                <svg width="64" height="76" viewBox="0 0 17 20" fill="none">
                    <path d="M14.06 10.62c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.85.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.32-3.5zM11.88 4.16c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.67-.92 2.66.97.08 1.96-.49 2.56-1.21z" fill="white" />
                </svg>
            </div>
            <h1>{t('about.title')}</h1>
            <div className="about-version">{t('about.version')}</div>

            <dl>
                <dt>{t('about.name')}</dt>
                <dd>{t('about.role')}</dd>
                <dt>📍</dt>
                <dd>{t('about.location')}</dd>
                <dt>{t('about.builtWith')}</dt>
                <dd>{STACK.join(' · ')}</dd>
            </dl>

            <button type="button" onClick={() => openUrl(REPO_URL)}>{t('about.more')}</button>
            <div className="about-copyright">© 2024 – {new Date().getFullYear()} Romeo Petit</div>
        </div>
    );
};

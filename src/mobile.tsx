import { useTranslation } from 'react-i18next';

import '@css/mobile.scss';

import { ProjectIcon } from '@atoms/project_icon/project_icon.tsx';
import { projects, EMAIL, GITHUB_URL, LINKEDIN_URL } from '#/data/projects.ts';
import { getProjectText, LANGUAGES, setLanguage, currentLanguage } from '#/i18n/index.ts';

const MobileView = () => {
    const { t } = useTranslation();
    const lang = currentLanguage();

    return (
        <div className="mobile">
            <header className="mobile-header">
                <div className="mobile-lang">
                    {LANGUAGES.map((lng) => (
                        <button type="button" key={lng} className={lng === lang ? 'active' : ''} onClick={() => setLanguage(lng)}>
                            {lng.toUpperCase()}
                        </button>
                    ))}
                </div>
                <h1>{t('mobile.hello')}</h1>
                <p>{t('mobile.intro')}</p>
            </header>

            <section>
                <h2>{t('mobile.projects')}</h2>
                <ul className="mobile-projects">
                    {projects.map((p) => {
                        const text = getProjectText(p.slug);
                        const link = p.links[0];
                        return (
                            <li key={p.slug}>
                                <a href={link?.url} target="_blank" rel="noreferrer">
                                    <ProjectIcon icon={p.icon} alt={p.name} size={44} />
                                    <span className="mobile-project-text">
                                        <span className="mobile-project-name">{p.name} <small>{text?.period}</small></span>
                                        <span className="mobile-project-summary">{text?.summary}</span>
                                    </span>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </section>

            <section>
                <h2>{t('mobile.contact')}</h2>
                <div className="mobile-links">
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
                    <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>
                    <span className="mobile-soon">{t('apps.cv')} <small>{t('cv.badge')}</small></span>
                </div>
            </section>
        </div>
    );
};

export default MobileView;

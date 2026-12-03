import { useTranslation } from 'react-i18next';

import '@atoms/project_template/style.scss';
import './style.scss';

import { Copy, S } from '@atoms/project_template/project_template.tsx';
import { getProject, type ProjectLink } from '#/data/projects.ts';
import { useProjectText } from '#/i18n/index.ts';

const ArrowIcon = () => (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path
            d="M0.292893 11.2929C-0.0976311 11.6834 -0.0976311 12.3166 0.292893 12.7071C0.683418 13.0976 1.31658 13.0976 1.70711 12.7071L0.292893 11.2929ZM13 0.999999C13 0.447714 12.5523 -8.70777e-07 12 -8.70777e-07L3 -8.70777e-07C2.44772 -8.70777e-07 2 0.447714 2 0.999999C2 1.55228 2.44772 2 3 2H11V10C11 10.5523 11.4477 11 12 11C12.5523 11 13 10.5523 13 10L13 0.999999ZM1.70711 12.7071L12.7071 1.70711L11.2929 0.292892L0.292893 11.2929L1.70711 12.7071Z"
            fill="white"
        />
    </svg>
);

const LinkButton = ({ link, primary }: { link: ProjectLink; primary: boolean }) => {
    const { t } = useTranslation();
    const label = link.label ? `${t(`project.link.${link.kind}`)} · ${link.label}` : t(`project.link.${link.kind}`);

    return (
        <a href={link.url} target="_blank" rel="noreferrer" className={`btn-watch-demo ${primary ? '' : 'secondary'}`}>
            {label}
            <ArrowIcon />
        </a>
    );
};

export const ProjectView = ({ slug }: { slug: string }) => {
    const { t } = useTranslation();
    const project = getProject(slug);
    const text = useProjectText(slug);

    if (!project || !text) return null;

    return (
        <article className="project">
            <header className="project-header">
                <div className="project-header-left">
                    <h1 className="project-header-left-title project-pr-title">{project.name}</h1>
                    <div className="project-header-left-sub-title project-sc-title">{text.subtitle}</div>
                </div>

                <div className="project-header-right project-pr-link">{text.period}</div>
            </header>

            <div className="project-body">
                {project.banner && (
                    <div className="project-body-preview" style={{ backgroundImage: `url(${project.banner})` }} />
                )}

                <p className="project-body-section project-summary project-pr-text">{text.summary}</p>

                <div className="project-body-section project-tags">
                    {project.tags.map((tag) => (
                        <span className="project-tag" key={tag}>{tag}</span>
                    ))}
                </div>

                {text.sections.map((section, i) => (
                    <section className="project-body-section" key={i}>
                        {section.title && (
                            <h2 className="project-body-section-title project-sc-title">{section.title}</h2>
                        )}
                        {section.paragraphs?.map((p, j) => (
                            <p className="project-body-section-text project-pr-text" key={j}>{p}</p>
                        ))}
                        {section.items && (
                            <ul>
                                {section.items.map((item, j) => (
                                    <li className="project-pr-text" key={j}>{item}</li>
                                ))}
                            </ul>
                        )}

                        {i === 0 && project.images.length >= 2 && (
                            <div className="project-body-section-images">
                                {project.images.slice(0, 2).map((src) => (
                                    <img src={src} alt={project.name} key={src} loading="lazy" />
                                ))}
                            </div>
                        )}
                    </section>
                ))}
            </div>

            <footer className="project-demo">
                <h2 className="project-demo-title project-sc-title">
                    {project.demo ? t('project.demo') : t('project.links')}
                </h2>

                <div className="project-demo-content">
                    {project.demo && (
                        <div className="project-demo-content-interactive">
                            <h3>{t('project.demoAccount')}</h3>
                            <div className="project-pr-text">
                                <S underline>URL</S>: <a href={project.demo.url} target="_blank" rel="noreferrer">
                                    {project.demo.url.replace(/^https?:\/\//, '')}
                                </a>
                            </div>
                            <div className="project-pr-text">
                                <S underline>Email</S>: <Copy value={project.demo.email} title={t('project.copy')}>{project.demo.email}</Copy>
                            </div>
                            <div className="project-pr-text">
                                <S underline>{t('project.password')}</S>: <Copy value={project.demo.password} title={t('project.copy')}>{project.demo.password}</Copy>
                            </div>
                        </div>
                    )}

                    <div className="project-demo-content-video project-links">
                        {project.links.map((link, i) => (
                            <LinkButton link={link} primary={i === 0} key={link.url} />
                        ))}
                    </div>
                </div>
            </footer>
        </article>
    );
};

import { useTranslation } from 'react-i18next';

import './style.scss';
import DocumentIcon from '@atoms/app_icon/icons/Documents.png';
import { useDesktop } from '#/desktop/DesktopContext.tsx';

/** Placeholder shown in place of the resume until it is ready. */
export const ComingSoon = () => {
    const { t } = useTranslation();
    const { open } = useDesktop();

    return (
        <div className="coming-soon">
            <div className="coming-soon-icon">
                <img src={DocumentIcon} alt="" width={84} height={84} draggable={false} />
                <span className="coming-soon-badge">{t('cv.badge')}</span>
            </div>

            <h1>{t('cv.title')}</h1>
            <p>{t('cv.text')}</p>

            <div className="coming-soon-actions">
                <button type="button" className="primary" onClick={() => open('projects')}>{t('cv.projects')}</button>
                <button type="button" onClick={() => open('contact')}>{t('cv.contact')}</button>
            </div>
        </div>
    );
};

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import './style.scss';
import { useDesktop } from '#/desktop/DesktopContext.tsx';
import { currentLanguage } from '#/i18n/index.ts';

const useNow = () => {
    const [now, setNow] = useState(new Date());
    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);
    return now;
};

export const LockScreen = () => {
    const { t } = useTranslation();
    const { setScreen } = useDesktop();
    const now = useNow();
    const lang = currentLanguage();

    return (
        <button type="button" className="lock-screen" onClick={() => setScreen('on')}>
            <div className="lock-screen-date">
                {now.toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long' })}
            </div>
            <div className="lock-screen-time">
                {now.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="lock-screen-user">
                <div className="lock-screen-avatar">RP</div>
                <div>{t('about.name')}</div>
                <div className="lock-screen-hint">{t('lock.unlock')}</div>
            </div>
        </button>
    );
};

export const OffScreen = () => {
    const { t } = useTranslation();

    return (
        <button type="button" className="off-screen" onClick={() => window.location.reload()}>
            <span>{t('lock.shutdown')}</span>
        </button>
    );
};

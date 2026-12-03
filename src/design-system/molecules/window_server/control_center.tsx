import { useTranslation } from 'react-i18next';

import { toggleFullscreen } from '#/desktop/utils.ts';

export const ControlCenter = ({ fullscreen }: { fullscreen: boolean }) => {
    const { t } = useTranslation();

    return (
        <div className="menu-dropdown right control-center">
            <button type="button" className={`control-center-tile toggle ${fullscreen ? 'on' : ''}`} onClick={() => toggleFullscreen()}>
                <span className="control-center-round">⛶</span>
                <span>
                    <div className="control-center-title">{t('status.fullscreen')}</div>
                    <div className="control-center-sub">{fullscreen ? t('status.on') : t('status.off')}</div>
                </span>
            </button>
        </div>
    );
};

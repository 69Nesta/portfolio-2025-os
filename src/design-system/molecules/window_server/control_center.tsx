import { useTranslation } from 'react-i18next';

import { toggleFullscreen } from '#/desktop/utils.ts';
import { setGlassPreference, supportsLiquid, useGlass, useLiquidGlass, type GlassPreference } from '#/desktop/glass.ts';

const GLASS_OPTIONS: GlassPreference[] = ['auto', 'liquid', 'blur', 'solid'];

export const ControlCenter = ({ fullscreen }: { fullscreen: boolean }) => {
    const { t } = useTranslation();
    const glass = useGlass();
    const ref = useLiquidGlass<HTMLDivElement>({ radius: 24, bevel: 14, scale: 22 });
    const liquidAvailable = supportsLiquid();

    return (
        <div className="menu-dropdown right control-center" ref={ref}>
            <button type="button" className={`control-center-tile toggle ${fullscreen ? 'on' : ''}`} onClick={() => toggleFullscreen()}>
                <span className="control-center-round">⛶</span>
                <span>
                    <div className="control-center-title">{t('status.fullscreen')}</div>
                    <div className="control-center-sub">{fullscreen ? t('status.on') : t('status.off')}</div>
                </span>
            </button>

            <div className="control-center-tile">
                <div>
                    <div className="control-center-title">{t('status.transparency')}</div>
                    <div className="control-center-sub">{t(`status.glass.${glass.level}`)}</div>
                </div>
                <div className="control-center-segment" role="radiogroup" aria-label={t('status.transparency')}>
                    {GLASS_OPTIONS.map((option) => (
                        <button
                            type="button"
                            role="radio"
                            key={option}
                            aria-checked={glass.preference === option}
                            className={glass.preference === option ? 'active' : ''}
                            disabled={option === 'liquid' && !liquidAvailable}
                            title={option === 'liquid' && !liquidAvailable ? t('status.liquidUnavailable') : undefined}
                            onClick={() => setGlassPreference(option)}
                        >
                            {t(`status.glassOption.${option}`)}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

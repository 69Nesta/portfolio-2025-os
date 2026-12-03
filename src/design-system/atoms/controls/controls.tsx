import type { MouseEvent } from 'react';
import './style.scss'

interface IControlsProps {
    onClose?: () => void,
    onMinimise?: () => void,
    onFullScreen?: () => void,
}

const stop = (cb?: () => void) => (e: MouseEvent) => {
    e.stopPropagation();
    cb?.();
};

export const Controls = ({onClose, onMinimise, onFullScreen}: IControlsProps) => {
    return <div className="controls" onMouseDown={(e) => e.stopPropagation()}>
        <button type="button" aria-label="close" className={`controls-btn ${onClose ? 'active' : ''}`} onClick={stop(onClose)}></button>
        <button type="button" aria-label="minimize" className={`controls-btn ${onMinimise ? 'active' : ''}`} onClick={stop(onMinimise)}></button>
        <button type="button" aria-label="full screen" className={`controls-btn ${onFullScreen ? 'active' : ''}`} onClick={stop(onFullScreen)}></button>
    </div>
}

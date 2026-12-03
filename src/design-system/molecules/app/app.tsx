import { PropsWithChildren, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';

import './style.scss'
import './style-project.scss'
import './style-application.scss'
import './style-contact.scss'

import { Controls } from '@atoms/controls/controls.tsx';
import { toggleFullscreen } from '#/desktop/utils.ts';

gsap.registerPlugin(Draggable);

export type WindowKind = 'project' | 'application' | 'contact';

export interface WindowProps {
    label: string;
    /** Used for CSS hooks (`app-id-…`). */
    uniqueKey: string;
    kind: WindowKind;
    minimized?: boolean;
    focused?: boolean;
    zIndex?: number;
    /** Cascade position of the window. */
    slot?: number;
    /** Lets the green button put the window content in full screen. */
    fullscreen?: boolean;
    className?: string;
    onFocus?: () => void;
    onClose?: () => void;
    onMinimize?: () => void;
}

export const App = ({
    label,
    uniqueKey,
    kind,
    minimized = false,
    focused = true,
    zIndex = 100,
    slot = 0,
    fullscreen = false,
    className = '',
    children,
    onFocus,
    onClose,
    onMinimize,
}: PropsWithChildren<WindowProps>) => {
    const windowRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const bodyRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!windowRef.current || !headerRef.current) return;

        const [draggable] = Draggable.create(windowRef.current, {
            bounds: '.apps-container',
            trigger: headerRef.current,
            allowEventDefault: true,
            zIndexBoost: false,
        });

        return () => {
            draggable.kill();
        };
    }, []);

    const offset = (slot % 8) * 28;

    return <section
        className={`app app-${kind} app-id-${uniqueKey} ${minimized ? '' : 'active'} ${focused ? 'focused' : ''} ${className}`}
        ref={windowRef}
        style={{ zIndex, top: 16 + offset, left: 16 + offset * 1.4 }}
        onMouseDown={onFocus}
        aria-label={label}
        aria-hidden={minimized}
    >
        <div className={`app-header app-${kind}-header`} ref={headerRef}>
            <Controls
                onClose={onClose}
                onMinimise={onMinimize}
                onFullScreen={fullscreen ? () => toggleFullscreen(bodyRef.current ?? undefined) : undefined}
            />
            <div className={`app-header-name app-${kind}-header-name unselectable`}>{label}</div>
        </div>
        <div className={`app-body app-${kind}-body app-id-${uniqueKey}-body`} ref={bodyRef}>
            {children}
        </div>
    </section>
}

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import i18n from '#/i18n/index.ts';

export const openUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
};

export const copyToClipboard = async (value: string) => {
    try {
        await navigator.clipboard.writeText(value);
        toast.success(i18n.t('menu.copied'));
    } catch {
        toast.error(value);
    }
};

export const isFullscreen = () => Boolean(document.fullscreenElement);

export const toggleFullscreen = (elem: HTMLElement = document.documentElement) => {
    if (document.fullscreenElement) return document.exitFullscreen();
    return elem.requestFullscreen?.();
};

export const useFullscreen = () => {
    const [fullscreen, setFullscreen] = useState(isFullscreen());

    useEffect(() => {
        const onChange = () => setFullscreen(isFullscreen());
        document.addEventListener('fullscreenchange', onChange);
        return () => document.removeEventListener('fullscreenchange', onChange);
    }, []);

    return fullscreen;
};

/** True on macOS / iOS, to show ⌘ instead of Ctrl. */
export const isApple = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
export const modKey = isApple ? '⌘' : 'Ctrl+';

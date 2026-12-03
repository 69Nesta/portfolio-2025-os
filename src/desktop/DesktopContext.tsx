import { createContext, PropsWithChildren, useCallback, useContext, useMemo, useReducer } from 'react';

/** Fixed apps, plus one window per project: `project:<slug>`. */
export type AppWindowId = 'projects' | 'terminal' | 'contact' | 'about' | 'cv';
export type WindowId = AppWindowId | `project:${string}`;

export type Screen = 'on' | 'locked' | 'off';

export interface WindowState {
    id: WindowId;
    minimized: boolean;
    z: number;
    /** Opening order, used to cascade new windows. */
    slot: number;
}

interface DesktopState {
    windows: WindowState[];
    nextZ: number;
    nextSlot: number;
    spotlight: boolean;
    screen: Screen;
    /** Bumped to ask an open terminal to run a command (e.g. "help" from the Help menu). */
    terminalCommand: { command: string; nonce: number } | null;
}

type Action =
    | { type: 'open'; id: WindowId }
    | { type: 'close'; id: WindowId }
    | { type: 'minimize'; id: WindowId }
    | { type: 'minimizeAll' }
    | { type: 'minimizeOthers'; id: WindowId }
    | { type: 'closeAll' }
    | { type: 'restoreAll' }
    | { type: 'spotlight'; open: boolean }
    | { type: 'screen'; screen: Screen }
    | { type: 'terminalCommand'; command: string };

const reducer = (state: DesktopState, action: Action): DesktopState => {
    switch (action.type) {
        case 'open': {
            const existing = state.windows.find((w) => w.id === action.id);
            if (existing) {
                return {
                    ...state,
                    nextZ: state.nextZ + 1,
                    windows: state.windows.map((w) =>
                        w.id === action.id ? { ...w, minimized: false, z: state.nextZ } : w),
                };
            }
            return {
                ...state,
                nextZ: state.nextZ + 1,
                nextSlot: state.nextSlot + 1,
                windows: [...state.windows, { id: action.id, minimized: false, z: state.nextZ, slot: state.nextSlot }],
            };
        }
        case 'close':
            return { ...state, windows: state.windows.filter((w) => w.id !== action.id) };
        case 'minimize':
            return {
                ...state,
                windows: state.windows.map((w) => (w.id === action.id ? { ...w, minimized: true } : w)),
            };
        case 'minimizeAll':
            return { ...state, windows: state.windows.map((w) => ({ ...w, minimized: true })) };
        case 'minimizeOthers':
            return {
                ...state,
                windows: state.windows.map((w) => (w.id === action.id ? w : { ...w, minimized: true })),
            };
        case 'closeAll':
            return { ...state, windows: [] };
        case 'restoreAll': {
            let z = state.nextZ;
            const windows = [...state.windows]
                .sort((a, b) => a.z - b.z)
                .map((w) => ({ ...w, minimized: false, z: z++ }));
            return { ...state, windows, nextZ: z };
        }
        case 'spotlight':
            return { ...state, spotlight: action.open };
        case 'screen':
            return { ...state, screen: action.screen, spotlight: false };
        case 'terminalCommand':
            return {
                ...state,
                terminalCommand: { command: action.command, nonce: (state.terminalCommand?.nonce ?? 0) + 1 },
            };
    }
};

export interface Desktop extends DesktopState {
    /** Visible window on top, if any. */
    focusedId: WindowId | null;
    isOpen: (id: WindowId) => boolean;
    open: (id: WindowId) => void;
    openProject: (slug: string) => void;
    close: (id: WindowId) => void;
    minimize: (id: WindowId) => void;
    /** Dock behaviour: open, restore, or focus. */
    activate: (id: WindowId) => void;
    minimizeAll: () => void;
    minimizeOthers: (id: WindowId) => void;
    closeAll: () => void;
    restoreAll: () => void;
    setSpotlight: (open: boolean) => void;
    setScreen: (screen: Screen) => void;
    runInTerminal: (command: string) => void;
}

const DesktopContext = createContext<Desktop | null>(null);

const initialWindows: WindowId[] = ['projects'];

export const DesktopProvider = ({ children, initial = initialWindows }: PropsWithChildren<{ initial?: WindowId[] }>) => {
    const [state, dispatch] = useReducer(reducer, undefined, () => ({
        windows: initial.map((id, i) => ({ id, minimized: false, z: 100 + i, slot: i })),
        nextZ: 100 + initial.length,
        nextSlot: initial.length,
        spotlight: false,
        screen: 'on' as Screen,
        terminalCommand: null,
    }));

    const open = useCallback((id: WindowId) => dispatch({ type: 'open', id }), []);
    const close = useCallback((id: WindowId) => dispatch({ type: 'close', id }), []);
    const minimize = useCallback((id: WindowId) => dispatch({ type: 'minimize', id }), []);

    const value = useMemo<Desktop>(() => {
        const visible = state.windows.filter((w) => !w.minimized);
        const focused = visible.reduce<WindowState | null>((top, w) => (!top || w.z > top.z ? w : top), null);

        return {
            ...state,
            focusedId: focused?.id ?? null,
            isOpen: (id) => state.windows.some((w) => w.id === id),
            open,
            openProject: (slug) => open(`project:${slug}`),
            close,
            minimize,
            activate: open,
            minimizeAll: () => dispatch({ type: 'minimizeAll' }),
            minimizeOthers: (id) => dispatch({ type: 'minimizeOthers', id }),
            closeAll: () => dispatch({ type: 'closeAll' }),
            restoreAll: () => dispatch({ type: 'restoreAll' }),
            setSpotlight: (o) => dispatch({ type: 'spotlight', open: o }),
            setScreen: (screen) => dispatch({ type: 'screen', screen }),
            runInTerminal: (command) => {
                open('terminal');
                dispatch({ type: 'terminalCommand', command });
            },
        };
    }, [state, open, close, minimize]);

    return <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useDesktop = () => {
    const ctx = useContext(DesktopContext);
    if (!ctx) throw new Error('useDesktop must be used inside <DesktopProvider>');
    return ctx;
};

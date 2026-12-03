import './style.scss';
import { KeyboardEvent, PropsWithChildren, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { buildFs, commonPrefix, completePath, displayPath, FsNode, getNode, resolvePath } from './fs.ts';
import { GITHUB_URL, LINKEDIN_URL, projects } from '#/data/projects.ts';
import { currentLanguage, LANGUAGES, setLanguage, type Language } from '#/i18n/index.ts';
import { useDesktop, type AppWindowId } from '#/desktop/DesktopContext.tsx';
import { openUrl } from '#/desktop/utils.ts';

type Color = 'white' | 'gray' | 'red' | 'blue' | 'green' | 'yellow' | 'cyan' | 'purple';

const C = ({ c = 'white', b = false, children }: PropsWithChildren<{ c?: Color; b?: boolean }>) =>
    <span className={`${c} ${b ? 'bold' : ''}`}>{children}</span>;

const Prompt = ({ cwd }: { cwd: string }) => (
    <span className="prompt">
        <C c="green" b>➜</C>
        <C c="cyan" b>{cwd === '~' ? '~' : cwd.split('/').pop()}</C>
    </span>
);

interface Entry {
    id: number;
    cwd: string;
    /** null for messages that are not the result of a command (welcome…). */
    command: string | null;
    output: ReactNode;
}

const COMMANDS = ['help', 'ls', 'cd', 'cat', 'pwd', 'tree', 'open', 'whoami', 'lang', 'history', 'echo', 'date', 'clear', 'exit'] as const;
type CommandName = (typeof COMMANDS)[number];

const USAGE: Record<CommandName, string> = {
    help: 'help',
    ls: 'ls [dir]',
    cd: 'cd <dir>',
    cat: 'cat <file>',
    pwd: 'pwd',
    tree: 'tree [dir]',
    open: 'open <target>',
    whoami: 'whoami',
    lang: 'lang <fr|en>',
    history: 'history',
    echo: 'echo <text>',
    date: 'date',
    clear: 'clear',
    exit: 'exit',
};

const APP_ALIASES: Record<string, AppWindowId> = {
    projects: 'projects', projets: 'projects', finder: 'projects',
    terminal: 'terminal', contact: 'contact', about: 'about', cv: 'cv', resume: 'cv', 'cv.pdf': 'cv',
};

const LINK_ALIASES: Record<string, string> = {
    github: GITHUB_URL, linkedin: LINKEDIN_URL,
};

// Last command received from the menus, kept across mounts so it only runs once.
let handledExternalNonce = 0;

const treeLines = (node: FsNode, prefix = ''): ReactNode[] => {
    if (node.type !== 'dir') return [];
    const entries = Object.entries(node.children);
    return entries.flatMap(([name, child], i) => {
        const last = i === entries.length - 1;
        return [
            <div key={prefix + name}>
                <C c="gray">{prefix}{last ? '└── ' : '├── '}</C>
                {child.type === 'dir' ? <C c="cyan" b>{name}</C> : <C>{name}</C>}
            </div>,
            ...treeLines(child, prefix + (last ? '    ' : '│   ')),
        ];
    });
};

export const Terminal = () => {
    const { t } = useTranslation();
    const desktop = useDesktop();

    const idRef = useRef(0);
    const [entries, setEntries] = useState<Entry[]>(() => [
        { id: idRef.current++, cwd: '~', command: null, output: <WelcomeMessage /> },
    ]);
    const [cwd, setCwd] = useState<string[]>([]);
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState<number | null>(null);

    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
    }, [entries]);

    const push = useCallback((command: string | null, output: ReactNode, at = cwd) => {
        setEntries((prev) => [...prev, { id: idRef.current++, cwd: displayPath(at), command, output }]);
    }, [cwd]);

    const err = (msg: string) => <C c="red">{msg}</C>;

    const run = useCallback((raw: string): ReactNode => {
        const [name = '', ...args] = raw.trim().split(/\s+/);
        const fs = buildFs();
        const arg = args[0];

        switch (name.toLowerCase() as CommandName | string) {
            case '':
                return null;

            case 'help':
                return <div className="list">
                    <div className="muted">{t('terminal.help.title')}</div>
                    {COMMANDS.map((c) =>
                        <div className="list-row" key={c}>
                            <C c="yellow">{USAGE[c]}</C>
                            <C>{t(`terminal.help.${c}`)}</C>
                        </div>)}
                    <div className="muted spaced">{t('terminal.help.keys')}</div>
                    {(['arrows', 'tab', 'ctrlL', 'ctrlC'] as const).map((k) =>
                        <div key={k}><C c="gray">• </C>{t(`terminal.help.${k}`)}</div>)}
                    <div className="spaced"><C c="purple">{t('terminal.tip')}</C></div>
                </div>;

            case 'ls': {
                const path = resolvePath(cwd, arg ?? '.');
                const node = getNode(fs, path);
                if (!node) return err(t('terminal.noSuchFile', { cmd: 'ls', path: arg }));
                if (node.type === 'file') return <C>{arg}</C>;
                return <div className="ls">
                    {Object.entries(node.children).map(([n, child]) =>
                        child.type === 'dir'
                            ? <C c="cyan" b key={n}>{n}/</C>
                            : <C c={child.url ? 'green' : 'white'} key={n}>{n}</C>)}
                </div>;
            }

            case 'cd': {
                const path = resolvePath(cwd, arg ?? '~');
                const node = getNode(fs, path);
                if (!node) return err(t('terminal.noSuchFile', { cmd: 'cd', path: arg }));
                if (node.type !== 'dir') return err(t('terminal.notADir', { path: arg }));
                setCwd(path);
                return null;
            }

            case 'cat': {
                if (!arg) return err(t('terminal.missingOperand', { cmd: 'cat' }));
                const node = getNode(fs, resolvePath(cwd, arg));
                if (!node) return err(t('terminal.noSuchFile', { cmd: 'cat', path: arg }));
                if (node.type === 'dir') return err(t('terminal.isADir', { path: arg }));
                return <div className="file">
                    {node.lines().map((line, i) =>
                        <div key={i} className={line.startsWith('#') ? 'heading' : ''}>{line || ' '}</div>)}
                </div>;
            }

            case 'pwd':
                return <C>/home/romeo{cwd.length ? `/${cwd.join('/')}` : ''}</C>;

            case 'tree': {
                const node = getNode(fs, resolvePath(cwd, arg ?? '.'));
                if (!node) return err(t('terminal.noSuchFile', { cmd: 'tree', path: arg }));
                return <div><C c="cyan" b>{arg ?? '.'}</C>{treeLines(node)}</div>;
            }

            case 'open': {
                if (!arg) return err(t('terminal.missingOperand', { cmd: 'open' }));
                const target = args.join(' ');
                const key = target.toLowerCase().replace(/\/$/, '');

                if (/^https?:\/\//.test(target)) {
                    openUrl(target);
                    return <C c="gray">{t('terminal.opening', { name: target })}</C>;
                }

                // A path in the virtual file system
                const path = resolvePath(cwd, target);
                const node = getNode(fs, path);
                if (node?.type === 'file' && node.url) {
                    openUrl(node.url);
                    return <C c="gray">{t('terminal.opening', { name: path.at(-1) })}</C>;
                }
                if (node && path[0] === 'projects' && path.length >= 2) {
                    const project = projects.find((p) => p.slug === path[1])!;
                    desktop.openProject(project.slug);
                    return <C c="gray">{t('terminal.opening', { name: project.name })}</C>;
                }

                if (key in APP_ALIASES) {
                    desktop.open(APP_ALIASES[key]);
                    return <C c="gray">{t('terminal.opening', { name: target })}</C>;
                }
                if (key in LINK_ALIASES) {
                    openUrl(LINK_ALIASES[key]);
                    return <C c="gray">{t('terminal.opening', { name: target })}</C>;
                }

                const compact = key.replace(/[\s_-]/g, '');
                const project = projects.find((p) =>
                    p.slug === compact || p.name.toLowerCase().replace(/[\s_-]/g, '') === compact);
                if (project) {
                    desktop.openProject(project.slug);
                    return <C c="gray">{t('terminal.opening', { name: project.name })}</C>;
                }

                return err(t('terminal.unknownTarget', { target }));
            }

            case 'whoami':
                return <div>
                    <C c="green" b>romeo</C>
                    <div>{(t('terminal.files.about', { returnObjects: true }) as string[])[0]}</div>
                </div>;

            case 'lang': {
                const lng = arg?.toLowerCase();
                if (!lng) return <C>{currentLanguage()}</C>;
                if (!(LANGUAGES as readonly string[]).includes(lng)) return err(t('terminal.langUsage'));
                setLanguage(lng as Language);
                return <C c="green">{t('terminal.langChanged', { lang: t(`lang.${lng}`, { lng }), lng })}</C>;
            }

            case 'history':
                return <div>
                    {[...history, raw].map((h, i) =>
                        <div key={i}><C c="gray">{String(i + 1).padStart(4, ' ')}  </C>{h}</div>)}
                </div>;

            case 'echo':
                return <C>{args.join(' ')}</C>;

            case 'date':
                return <C>{new Date().toLocaleString(currentLanguage(), { dateStyle: 'full', timeStyle: 'medium' })}</C>;

            case 'clear':
                setEntries([]);
                return null;

            case 'exit':
                desktop.close('terminal');
                return null;

            case 'sudo':
                return <C c="yellow">{t('terminal.sudo')}</C>;

            default:
                return err(t('terminal.notFound', { cmd: name }));
        }
    }, [cwd, desktop, history, t]);

    const submit = useCallback((raw: string) => {
        const command = raw.trim();
        const output = run(command);
        if (command.split(/\s+/)[0] !== 'clear') push(raw, output);
        if (command) setHistory((h) => (h.at(-1) === command ? h : [...h, command]));
        setHistoryIndex(null);
        setInput('');
    }, [push, run]);

    // Commands sent from the menu bar (Help > Terminal help…)
    useEffect(() => {
        const ext = desktop.terminalCommand;
        if (!ext || ext.nonce <= handledExternalNonce) return;
        handledExternalNonce = ext.nonce;
        submit(ext.command);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [desktop.terminalCommand]);

    const complete = () => {
        const tokens = input.split(' ');
        const last = tokens.at(-1) ?? '';

        if (tokens.length === 1) {
            const matches = COMMANDS.filter((c) => c.startsWith(last));
            if (matches.length === 1) setInput(`${matches[0]} `);
            else if (matches.length > 1) push(input, <div className="ls">{matches.map((m) => <C key={m}>{m}</C>)}</div>);
            return;
        }

        const { base, matches } = completePath(buildFs(), cwd, last);
        if (matches.length === 0) return;

        const prefix = commonPrefix(matches);
        if (matches.length === 1 || prefix.length > last.length - base.length) {
            tokens[tokens.length - 1] = base + (matches.length === 1 ? matches[0] : prefix);
            setInput(tokens.join(' '));
        } else {
            push(input, <div className="ls">{matches.map((m) =>
                <C key={m} c={m.endsWith('/') ? 'cyan' : 'white'} b={m.endsWith('/')}>{m}</C>)}</div>);
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            submit(input);
        } else if (e.key === 'Tab') {
            e.preventDefault();
            complete();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (!history.length) return;
            const i = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
            setHistoryIndex(i);
            setInput(history[i]);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex === null) return;
            const i = historyIndex + 1;
            if (i >= history.length) {
                setHistoryIndex(null);
                setInput('');
            } else {
                setHistoryIndex(i);
                setInput(history[i]);
            }
        } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
            e.preventDefault();
            setEntries([]);
        } else if (e.ctrlKey && e.key.toLowerCase() === 'c') {
            e.preventDefault();
            push(`${input}^C`, null);
            setInput('');
            setHistoryIndex(null);
        }
    };

    const focusInput = () => {
        if (window.getSelection()?.toString()) return;
        inputRef.current?.focus();
    };

    return (
        <div className="terminal terminal-app" onClick={focusInput} ref={scrollRef}>
            <div className="terminal-content">
                {entries.map((entry) => (
                    <div className="entry" key={entry.id}>
                        {entry.command !== null && (
                            <div className="line">
                                <Prompt cwd={entry.cwd} />
                                <span className="command">{entry.command}</span>
                            </div>
                        )}
                        {entry.output && <div className="output">{entry.output}</div>}
                    </div>
                ))}

                <div className="line">
                    <Prompt cwd={displayPath(cwd)} />
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                            setHistoryIndex(null);
                        }}
                        onKeyDown={handleKeyDown}
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        aria-label="terminal input"
                        autoFocus
                    />
                </div>
            </div>
        </div>
    );
};

const WelcomeMessage = () => {
    const { t } = useTranslation();
    return <div><C c="green">ヽ(ˋ▽ˊ)ノ</C> <C>{t('terminal.welcome')}</C></div>;
};

import i18n from '#/i18n/index.ts';
import { getProjectText } from '#/i18n/index.ts';
import { projects } from '#/data/projects.ts';

export type FsNode =
    | { type: 'dir'; children: Record<string, FsNode> }
    | { type: 'file'; lines: () => string[]; /** `open` target instead of printing. */ url?: string };

const file = (lines: () => string[], url?: string): FsNode => ({ type: 'file', lines, url });
const dir = (children: Record<string, FsNode>): FsNode => ({ type: 'dir', children });

const t = (key: string) => i18n.t(key);
const lines = (key: string) => i18n.t(key, { returnObjects: true }) as string[];

const projectReadme = (slug: string) => (): string[] => {
    const project = projects.find((p) => p.slug === slug)!;
    const text = getProjectText(slug);
    if (!text) return [];

    const out = [
        `# ${project.name} — ${text.subtitle}`,
        '',
        text.summary,
        '',
        `${t('terminal.files.readme.period')} : ${text.period}`,
        `${t('terminal.files.readme.stack')}  : ${project.tags.join(', ')}`,
    ];

    for (const section of text.sections) {
        out.push('');
        if (section.title) out.push(`## ${section.title}`, '');
        section.paragraphs?.forEach((p) => out.push(p));
        section.items?.forEach((item) => out.push(`  - ${item}`));
    }

    out.push('', `## ${t('terminal.files.readme.links')}`, '');
    project.links.forEach((l) => out.push(`  - ${l.url}`));

    return out;
};

/** Root is the home directory "~". Rebuilt on each command so it follows the language. */
export const buildFs = (): FsNode =>
    dir({
        'about.txt': file(() => lines('terminal.files.about')),
        'contact.txt': file(() => lines('terminal.files.contact')),
        'skills.txt': file(() => lines('terminal.files.skills')),
        'cv.pdf': file(() => [t('cv.terminal')]),
        projects: dir(
            Object.fromEntries(
                projects.map((p) => [
                    p.slug,
                    dir({
                        'README.md': file(projectReadme(p.slug)),
                        ...(p.links[0] ? { 'link.url': file(() => p.links.map((l) => l.url), p.links[0].url) } : {}),
                    }),
                ]),
            ),
        ),
    });

/** Resolves `target` against `cwd` (both relative to ~). Returns null if it goes outside the tree. */
export const resolvePath = (cwd: string[], target = ''): string[] => {
    const parts = target.startsWith('~') || target.startsWith('/') ? [] : [...cwd];
    for (const part of target.replace(/^~\/?/, '').split('/')) {
        if (!part || part === '.') continue;
        if (part === '..') parts.pop();
        else parts.push(part);
    }
    return parts;
};

export const getNode = (root: FsNode, path: string[]): FsNode | null => {
    let node: FsNode = root;
    for (const part of path) {
        if (node.type !== 'dir' || !(part in node.children)) return null;
        node = node.children[part];
    }
    return node;
};

export const displayPath = (path: string[]) => (path.length ? `~/${path.join('/')}` : '~');

/** Lists `path/` children whose name starts with the last segment of `partial`. */
export const completePath = (root: FsNode, cwd: string[], partial: string): { base: string; matches: string[] } => {
    const slash = partial.lastIndexOf('/');
    const base = slash >= 0 ? partial.slice(0, slash + 1) : '';
    const prefix = slash >= 0 ? partial.slice(slash + 1) : partial;

    const node = getNode(root, resolvePath(cwd, base || '.'));
    if (!node || node.type !== 'dir') return { base, matches: [] };

    const matches = Object.entries(node.children)
        .filter(([name]) => name.toLowerCase().startsWith(prefix.toLowerCase()))
        .map(([name, child]) => (child.type === 'dir' ? `${name}/` : name));

    return { base, matches };
};

export const commonPrefix = (words: string[]) =>
    words.reduce((prefix, w) => {
        let i = 0;
        while (i < prefix.length && i < w.length && prefix[i] === w[i]) i++;
        return prefix.slice(0, i);
    }, words[0] ?? '');

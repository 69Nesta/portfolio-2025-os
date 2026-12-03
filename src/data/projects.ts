import CuterStikInGame from '@assets/projects/cuterstik/ingame.jpg';
import CuterStikLobby from '@assets/projects/cuterstik/lobby.jpg';
import PakManLobby from '@assets/projects/pakman/lobby.jpg';
import PakManGame from '@assets/projects/pakman/game.jpg';
import FlyInScene from '@assets/projects/flyin/scene.jpg';
import FlyInEditor from '@assets/projects/flyin/editor.jpg';
import RagAnswer from '@assets/projects/rag/answer.jpg';
import RagHyde from '@assets/projects/rag/hyde.jpg';
import HarMain from '@assets/projects/har/main.jpg';
import HarFilter from '@assets/projects/har/filter.jpg';
import NaimIpad from '@assets/projects/naim/ipad.jpg';
import NaimIphone from '@assets/projects/naim/iphone.jpg';
import TelekinoHero from '@assets/projects/telekino/hero.jpg';
import TelekinoPairing from '@assets/projects/telekino/pairing.jpg';
import TelekinoFavorites from '@assets/projects/telekino/favorites.jpg';
import CallMeMaybeHelp from '@assets/projects/callmemaybe/help.jpg';
import OkNestorBanner from '@assets/projects/oknestor/banner.png';
import OkNestor1 from '@assets/projects/oknestor/image_1.png';
import OkNestor2 from '@assets/projects/oknestor/image_2.png';
import RootMeBanner from '@assets/projects/rootme/banner.png';
import RootMe1 from '@assets/projects/rootme/image_1.png';
import RootMe2 from '@assets/projects/rootme/image_2.png';
import ServerBanner from '@assets/projects/server/banner.png';
import Server1 from '@assets/projects/server/image_1.png';
import Server2 from '@assets/projects/server/image_2.png';
import WhatsWebBanner from '@assets/projects/whatsweb/banner.jpg';
import WhatsWeb1 from '@assets/projects/whatsweb/image_1.png';
import WhatsWeb2 from '@assets/projects/whatsweb/image_2.png';

import WhatsWebIcon from '@atoms/app_icon/icons/WhatsWeb.svg';
import OkNestorIcon from '@atoms/app_icon/icons/OkNestor.svg';
import RootMeIcon from '@atoms/app_icon/icons/RootMe.svg';
import ServerIcon from '@atoms/app_icon/icons/Termius.svg';

export type ProjectCategory = 'perso' | '42';

export type LinkKind = 'repo' | 'site' | 'video' | 'play' | 'profile';

export interface ProjectLink {
    kind: LinkKind;
    url: string;
    /** Shown instead of the default label for the kind (e.g. several repos). */
    label?: string;
}

/** Either an image, or a generated icon (gradient + glyph). */
export type ProjectIcon =
    /** `bleed`: the image fills its whole square, so it is shrunk to match macOS icons' margin. */
    | { src: string; bleed?: boolean }
    | { glyph: string; from: string; to: string };

export interface Project {
    slug: string;
    name: string;
    /** Used to sort, newest first. */
    year: number;
    category: ProjectCategory;
    icon: ProjectIcon;
    tags: string[];
    links: ProjectLink[];
    banner?: string;
    images: string[];
    /** Demo account shown in the project window. */
    demo?: { url: string; email: string; password: string };
}

const gh = (repo: string) => `https://github.com/69Nesta/${repo}`;

export const projects: Project[] = [
    {
        slug: 'cuterstik',
        name: 'CuterStik',
        year: 2026,
        category: 'perso',
        icon: { glyph: '🎯', from: '#ff7a59', to: '#c2185b' },
        tags: ['Rust', 'WebAssembly', 'React Three Fiber', 'Axum', 'WebSocket'],
        links: [{ kind: 'repo', url: gh('CuterStik') }],
        banner: CuterStikInGame,
        images: [CuterStikLobby, CuterStikInGame],
    },
    {
        slug: 'pakman',
        name: 'Pak-Man',
        year: 2026,
        category: '42',
        icon: { glyph: '👻', from: '#ffd54f', to: '#f57f17' },
        tags: ['Python', 'OpenGL', 'A*', 'itch.io'],
        links: [
            { kind: 'play', url: 'https://69nesta.itch.io/pak-man' },
            { kind: 'repo', url: gh('42-pak-man') },
        ],
        banner: PakManLobby,
        images: [PakManLobby, PakManGame],
    },
    {
        slug: 'inception',
        name: 'Inception',
        year: 2026,
        category: '42',
        icon: { glyph: '🐳', from: '#4fc3f7', to: '#0d47a1' },
        tags: ['Docker', 'Docker Compose', 'NGINX', 'WordPress', 'MariaDB', 'Redis'],
        links: [{ kind: 'repo', url: gh('42-Inception') }],
        images: [],
    },
    {
        slug: 'har',
        name: 'har-downloader',
        year: 2026,
        category: 'perso',
        icon: { glyph: '📦', from: '#a1887f', to: '#4e342e' },
        tags: ['Rust', 'TUI', 'CLI'],
        links: [{ kind: 'repo', url: gh('har-downloader') }],
        banner: HarMain,
        images: [HarMain, HarFilter],
    },
    {
        slug: 'telekino',
        name: 'Telekino',
        year: 2026,
        category: 'perso',
        icon: { glyph: '🖱️', from: '#b388ff', to: '#4527a0' },
        tags: ['Rust', 'Axum', 'React', 'WebSocket', 'PWA', 'Tailwind'],
        links: [
            { kind: 'site', url: 'https://telekino.vercel.app' },
            { kind: 'repo', url: gh('telekino') },
        ],
        banner: TelekinoHero,
        images: [TelekinoPairing, TelekinoFavorites],
    },
    {
        slug: 'naim',
        name: 'Naim Control',
        year: 2026,
        category: 'perso',
        icon: { glyph: '🔊', from: '#90a4ae', to: '#263238' },
        tags: ['Reverse engineering', 'Rust', 'TCP', 'WebSocket', 'React', 'Tauri', 'PWA'],
        links: [
            { kind: 'repo', url: gh('naim-control'), label: 'naim-control' },
            { kind: 'repo', url: gh('naim-client'), label: 'naim-client' },
            { kind: 'repo', url: gh('naim-app'), label: 'naim-app' },
        ],
        banner: NaimIpad,
        images: [NaimIpad, NaimIphone],
    },
    {
        slug: 'rag',
        name: 'RAG Against the Machine',
        year: 2026,
        category: '42',
        icon: { glyph: '🧠', from: '#f48fb1', to: '#6a1b9a' },
        tags: ['Python', 'RAG', 'BM25', 'ChromaDB', 'LLM'],
        links: [{ kind: 'repo', url: gh('42-RAG-Against-The-Machine') }],
        banner: RagAnswer,
        images: [RagAnswer, RagHyde],
    },
    {
        slug: 'flyin',
        name: 'Fly-in',
        year: 2026,
        category: '42',
        icon: { glyph: '🚁', from: '#80deea', to: '#00695c' },
        tags: ['Python', 'Dinic', 'OpenGL', 'TypeScript', 'Canvas'],
        links: [
            { kind: 'site', url: 'https://flyin-editor.cheznestor.fr' },
            { kind: 'repo', url: gh('42-Fly-in'), label: 'Fly-in' },
            { kind: 'repo', url: gh('Fly-In-Map-Editor'), label: 'Map Editor' },
        ],
        banner: FlyInScene,
        images: [FlyInScene, FlyInEditor],
    },
    {
        slug: 'callmemaybe',
        name: 'Call Me Maybe',
        year: 2026,
        category: '42',
        icon: { glyph: '📞', from: '#aed581', to: '#33691e' },
        tags: ['Python', 'LLM', 'Constrained decoding', 'Pydantic'],
        links: [{ kind: 'repo', url: gh('42-Call-Me-Maybe') }],
        banner: CallMeMaybeHelp,
        images: [],
    },
    {
        slug: 'school42',
        name: '42',
        year: 2025,
        category: '42',
        icon: { glyph: '42', from: '#424242', to: '#000000' },
        tags: ['C', 'Python', 'Shell', 'Linux', 'Docker', 'Networking'],
        links: [{ kind: 'profile', url: 'https://github.com/69Nesta?tab=repositories&q=42-' }],
        images: [],
    },
    {
        slug: 'dynflare',
        name: 'dynflare',
        year: 2022,
        category: 'perso',
        icon: { glyph: '☁️', from: '#ffb74d', to: '#e65100' },
        tags: ['Rust', 'Cloudflare API', 'DNS'],
        links: [{ kind: 'repo', url: gh('dynflare') }],
        images: [],
    },
    {
        slug: 'seedplanter',
        name: 'SeedPlanter',
        year: 2023,
        category: 'perso',
        icon: { glyph: '🌱', from: '#9ccc65', to: '#2e7d32' },
        tags: ['Java', 'Spigot', 'Paper', 'Minecraft'],
        links: [{ kind: 'repo', url: gh('SeedPlanter') }],
        images: [],
    },
    {
        slug: 'oknestor',
        name: 'OkNestor',
        year: 2023,
        category: 'perso',
        icon: { src: OkNestorIcon },
        tags: ['JavaScript', 'Vosk', 'OpenAI', 'ElevenLabs'],
        links: [
            { kind: 'video', url: 'https://youtu.be/O9ZZR2-Mp3c' },
            { kind: 'repo', url: gh('okNestor') },
        ],
        banner: OkNestorBanner,
        images: [OkNestor1, OkNestor2],
    },
    {
        slug: 'rootme',
        name: 'RootMe',
        year: 2022,
        category: 'perso',
        icon: { src: RootMeIcon },
        tags: ['CTF', 'Web', 'Network'],
        links: [{ kind: 'profile', url: 'https://www.root-me.org/69Nesta' }],
        banner: RootMeBanner,
        images: [RootMe1, RootMe2],
    },
    {
        slug: 'whatsweb',
        name: 'WhatsWeb',
        year: 2021,
        category: 'perso',
        icon: { src: WhatsWebIcon },
        tags: ['Node.js', 'WebSocket', 'PHP', 'SQL'],
        links: [
            { kind: 'site', url: 'https://whatsweb.fr' },
            { kind: 'video', url: 'https://youtu.be/qsX7QknTrW0' },
        ],
        banner: WhatsWebBanner,
        images: [WhatsWeb1, WhatsWeb2],
        demo: { url: 'https://whatsweb.fr', email: 'demo@whatsweb.fr', password: 'demo1234' },
    },
    {
        slug: 'server',
        name: 'Home Server',
        year: 2021,
        category: 'perso',
        icon: { src: ServerIcon },
        tags: ['Raspberry Pi', 'Linux', 'NGINX', 'Pterodactyl'],
        links: [{ kind: 'video', url: 'https://youtu.be/_tOfMbJ6Ij4' }],
        banner: ServerBanner,
        images: [Server1, Server2],
    },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Projects pinned in the Dock. */
export const dockProjects = ['telekino', 'rag', 'pakman', 'whatsweb', 'oknestor'];

/** Projects made in 2023 or before are shown in the "Archives" folder. */
export const isArchived = (p: Project) => p.year <= 2023;

export const GITHUB_URL = 'https://github.com/69Nesta';
export const LINKEDIN_URL = 'https://linkedin.com/in/romeo-petit';
export const REPO_URL = 'https://github.com/69Nesta/portfolio-2025-os';
export const EMAIL = 'romeo@cheznestor.fr';

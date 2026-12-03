import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dock } from './dock.tsx';
import { appIcons } from '#/desktop/registry.tsx';
import { projects } from '#/data/projects.ts';

const meta = {
    component: Dock,
    title: 'Molecules/Dock',
} satisfies Meta<typeof Dock>;

export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => {};

export const Base: Story = {
    parameters: { backgrounds: { default: 'wallpaper' } },
    args: {
        groups: [
            [
                { id: 'projects', label: 'Projets', icon: appIcons.projects, active: true, onClick: noop },
                ...projects.slice(0, 4).map((p) => ({ id: p.slug, label: p.name, icon: p.icon, active: false, onClick: noop })),
            ],
            [{ id: 'terminal', label: 'Terminal', icon: appIcons.terminal, active: false, onClick: noop }],
            [{ id: 'contact', label: 'Contact', icon: appIcons.contact, active: false, onClick: noop }],
        ],
    },
};

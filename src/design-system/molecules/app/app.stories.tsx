import type { Meta, StoryObj } from '@storybook/react-vite';
import { App } from './app.tsx';
import { ProjectView } from '@molecules/project_view/project_view.tsx';

const meta = {
    title: 'Molecules/App',
    component: App,
} satisfies Meta<typeof App>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Project: Story = {
    parameters: { backgrounds: { default: 'wallpaper' } },
    args: {
        label: 'WhatsWeb',
        uniqueKey: 'whatsweb',
        kind: 'project',
        fullscreen: true,
        children: <ProjectView slug="whatsweb" />,
    },
};

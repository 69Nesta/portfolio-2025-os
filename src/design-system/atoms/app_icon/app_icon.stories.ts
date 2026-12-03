import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppIcon } from './app_icon.tsx';
import WhatsWeb from './icons/WhatsWeb.svg';

const meta = {
    title: 'Atom/AppIcon',
    component: AppIcon,
} satisfies Meta<typeof AppIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Image: Story = {
    parameters: { backgrounds: { default: 'wallpaper' } },
    args: { label: 'WhatsWeb', icon: { src: WhatsWeb }, active: true, index: 0 },
};

export const Generated: Story = {
    ...Image,
    args: { label: 'CuterStik', icon: { glyph: '🎯', from: '#ff7a59', to: '#c2185b' }, active: false, index: 1 },
};

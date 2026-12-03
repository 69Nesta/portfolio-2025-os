import type { StorybookConfig } from '@storybook/react-vite';

// Aliases (@atoms, @molecules, #…) come from the project's vite.config.ts
const config: StorybookConfig = {
    stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
    addons: [
        '@storybook/addon-onboarding',
        '@storybook/addon-docs',
        '@chromatic-com/storybook',
    ],
    framework: {
        name: '@storybook/react-vite',
        options: {},
    },
};

export default config;

import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

import path from 'path'

// https://vite.dev/config/
export default defineConfig({
    base: '',
    plugins: [react()],

    resolve: {
        alias: {
            '@atoms': path.resolve(import.meta.dirname, 'src/design-system/atoms'),
            '@molecules': path.resolve(import.meta.dirname, 'src/design-system/molecules'),
            '@assets': path.resolve(import.meta.dirname, 'src/assets'),
            '@types': path.resolve(import.meta.dirname, 'src/types'),
            '@css': path.resolve(import.meta.dirname, 'src/css'),
            '#': path.resolve(import.meta.dirname, 'src/'),
        },
    },

    build: {
        rolldownOptions: {
            output: {
                // Libraries in their own chunks: smaller entry, and cached across deploys
                codeSplitting: {
                    groups: [
                        { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
                        { name: 'gsap', test: /node_modules[\\/]gsap[\\/]/ },
                        { name: 'i18n', test: /node_modules[\\/](i18next|react-i18next|i18next-browser-languagedetector|html-parse-stringify|void-elements)[\\/]/ },
                        { name: 'date-fns', test: /node_modules[\\/]date-fns[\\/]/ },
                    ],
                },
            },
        },
    },

    css: {
        preprocessorOptions: {
            scss: {
                additionalData: ``,
            },
        }
    },
})

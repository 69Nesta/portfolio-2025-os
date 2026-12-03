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

    css: {
        preprocessorOptions: {
            scss: {
                additionalData: ``,
            },
        }
    },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // Required for GitHub Pages: site is served at https://<user>.github.io/meghanathreddy-main/
    base: '/meghanathreddy-main/',
})

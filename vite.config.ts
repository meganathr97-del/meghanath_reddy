import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    // Required for GitHub Pages: site is served at https://meganathr97-del.github.io/meghanath_reddy/
    base: '/meghanath_reddy/',
})

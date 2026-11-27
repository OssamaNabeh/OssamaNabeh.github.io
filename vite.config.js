import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base is './' (relative) so the build works at https://<username>.github.io/
// (user site) and also under a sub-path, without any change.
// If you ever deploy to a project repo, './' still works for this single-page app.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: { vendor: ['react', 'react-dom'], motion: ['framer-motion'] },
      },
    },
  },
})

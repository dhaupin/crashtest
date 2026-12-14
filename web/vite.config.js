import fs from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import site from './src/site.config.js'

// The site's <head> extras live in head.html (site-owned); inject them before
// the closing head tag so the shell's index.html stays untouched.
const headFile = new URL('./head.html', import.meta.url)
const head = fs.existsSync(headFile) ? fs.readFileSync(headFile, 'utf8') : ''

export default defineConfig({
  base: site.mount?.path || '/',
  plugins: [
    react(),
    {
      name: 'site-head',
      transformIndexHtml(html) {
        return head ? html.replace('</head>', `${head}\n</head>`) : html
      },
    },
  ],
  build: {
    outDir: 'dist',
    // Performance optimizations
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Separate vendor chunk for better caching. vite 8 is rolldown-based:
        // manualChunks must be a FUNCTION (the object form vite <=7 accepted is
        // rejected), and minify defaults to oxc (esbuild is unbundled).
        manualChunks(id) {
          if (id.replace(/\\/g, '/').includes('node_modules/react')) return 'vendor'
        },
      },
    },
  },
  // Hint to browsers about preloaded resources
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
})

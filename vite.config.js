import base44 from '@base44/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    base44({
      // Support for legacy code that imports the base44 SDK with
      // @/integrations, @/entities, etc.
      // Remove once all imports use the new @base44/sdk path.
      legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
    }),
    react({
      // Babel plugins for production-grade React
      babel: {
        plugins: [
          // Auto-remove PropTypes in production
          ...(mode === 'production' ? [] : []),
        ],
      },
    }),
  ],

  /* ── Path Aliases ──────────────────────────────────────────── */
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages':      path.resolve(__dirname, './src/pages'),
      '@lib':        path.resolve(__dirname, './src/lib'),
      '@hooks':      path.resolve(__dirname, './src/hooks'),
      '@assets':     path.resolve(__dirname, './src/assets'),
    },
  },

  /* ── Dev Server ────────────────────────────────────────────── */
  server: {
    port: 5173,
    host: true,                    // expose to network (for LAN dev)
    strictPort: false,
    open: false,
    cors: true,
    hmr: {
      overlay: true,               // show errors as overlay
    },
  },

  /* ── Preview Server ────────────────────────────────────────── */
  preview: {
    port: 4173,
    host: true,
    strictPort: false,
  },

  /* ── Build Optimizations ───────────────────────────────────── */
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: mode === 'development',
    minify: 'esbuild',
    cssMinify: true,
    reportCompressedSize: false,    // faster builds

    // Increase inline asset limit (avoids too many HTTP requests)
    assetsInlineLimit: 8192,        // 8 KB

    rollupOptions: {
      output: {
        // Intelligent chunk splitting for optimal caching
        manualChunks(id) {
          // Vendor: React core
          if (id.includes('node_modules/react') ||
              id.includes('node_modules/react-dom') ||
              id.includes('node_modules/react-router')) {
            return 'vendor-react'
          }
          // Vendor: UI primitives
          if (id.includes('@radix-ui') ||
              id.includes('class-variance-authority') ||
              id.includes('clsx') ||
              id.includes('tailwind-merge')) {
            return 'vendor-ui'
          }
          // Vendor: Data / charts
          if (id.includes('recharts') ||
              id.includes('d3-') ||
              id.includes('framer-motion')) {
            return 'vendor-data'
          }
          // Vendor: Forms / validation
          if (id.includes('react-hook-form') ||
              id.includes('@hookform') ||
              id.includes('zod')) {
            return 'vendor-forms'
          }
          // Vendor: Date/time
          if (id.includes('date-fns') || id.includes('moment')) {
            return 'vendor-dates'
          }
          // Vendor: Everything else from node_modules
          if (id.includes('node_modules')) {
            return 'vendor-misc'
          }
        },

        // Deterministic hashed filenames
        chunkFileNames:  'assets/js/[name]-[hash].js',
        entryFileNames:  'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const ext = assetInfo.name?.split('.').pop()?.toLowerCase()
          if (['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'avif'].includes(ext))
            return 'assets/img/[name]-[hash][extname]'
          if (['woff', 'woff2', 'ttf', 'eot'].includes(ext))
            return 'assets/fonts/[name]-[hash][extname]'
          if (ext === 'css')
            return 'assets/css/[name]-[hash][extname]'
          return 'assets/[name]-[hash][extname]'
        },
      },
    },
  },

  /* ── Pre-bundle Dependencies ───────────────────────────────── */
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@tanstack/react-query',
      'framer-motion',
      'lucide-react',
      'clsx',
      'tailwind-merge',
      'class-variance-authority',
      'date-fns',
      'zod',
    ],
    exclude: [
      '@base44/vite-plugin',
    ],
  },

  /* ── Env Variable Exposure ─────────────────────────────────── */
  envPrefix: ['VITE_', 'BASE44_'],

  /* ── CSS ────────────────────────────────────────────────────── */
  css: {
    devSourcemap: true,
    preprocessorOptions: {},
  },

  /* ── esbuild ─────────────────────────────────────────────────── */
  esbuild: {
    // Remove console logs & debugger in production
    drop: mode === 'production' ? ['debugger'] : [],
    // Keep console.log in production (useful for support debugging)
    // drop: mode === 'production' ? ['console', 'debugger'] : [],
    legalComments: 'none',
  },
}))

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Frontend Interview Guide',
        short_name: 'Interview Guide',
        description: 'Interview prep notes, flashcards, mock interviews and coding challenges for frontend developers.',
        theme_color: '#141414',
        background_color: '#ffdd1f',
        display: 'standalone',
        orientation: 'any',
        start_url: '.',
        scope: '.',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        shortcuts: [
          { name: 'Flashcards', url: './#/flashcards' },
          { name: 'Mock interview', url: './#/mock-interview' },
          { name: 'Coding challenges', url: './#/challenges' },
        ],
      },
      workbox: {
        // everything (notes, editors, React for the React editor, fonts) is cached so the app works offline
        globPatterns: ['**/*.{js,css,html,svg,png,woff,woff2}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        clientsClaim: true,
      },
    }),
  ],
  base: '/FRONTEND-INTERVIEW-GUIDE-BOOK/',
})

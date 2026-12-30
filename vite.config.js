import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  /* Must match the GitHub repository name: the site is served from /chinese-flashcards/. */
  base: '/chinese-flashcards/',
  build: { chunkSizeWarningLimit: 900 },
  plugins: [
    react(),
    VitePWA({
      /* Saves the app on the device so it opens without a connection. New versions
         download in the background and appear the next time the app is opened. */
      registerType: 'autoUpdate',
      workbox: { globPatterns: ['**/*.{js,css,html,png}'] },
      manifest: {
        name: 'Chinese Flashcard',
        short_name: 'Chinese Flashcard',
        description: 'Learn to read Chinese signs, one character at a time.',
        lang: 'en',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#eef0f4',
        theme_color: '#b3382c',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})

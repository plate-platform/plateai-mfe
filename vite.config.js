import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'plateaiMfe',
      filename: 'remoteEntry.js',
      exposes: {
        './PlateAIApp': './src/App.vue',
      },
      shared: ['vue', 'vue-router']
    })
  ],
  server: {
    port: 3005,
    cors: true,
    hmr: { port: 3005 }
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
    modulePreload: false
  }
})

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Cambiar 'modulo-8' por el nombre de tu repositorio en GitHub
// Si despliegas en https://usuario.github.io/modulo-8/, usa '/modulo-8/'
// Si despliegas en raíz, usa '/'
export default defineConfig({
  plugins: [vue()],
  base: '/modulo-8/',
  server: {
    port: 5173
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})

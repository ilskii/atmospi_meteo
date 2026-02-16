import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  /*
  server: {
    port: 3000, // Verkkopalvelimen portti
    proxy: {  // Proxy-asetukset API-kutsuille C# backendiin
      '/api': 'http://localhost:5000',
    },
  },*/
})

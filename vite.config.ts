import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
   federation({
    name:"host_app",
    remotes:{
      remote_app: "http://localhost:5174/assets/remoteEntry.js"
    },
    shared:["react","react-dom"]
   })
  ],
    build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: Number(process.env.PORT) || 5173,
    host: true,
  },
})

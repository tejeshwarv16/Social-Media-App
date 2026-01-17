import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,      // This exposes the app to the network
    strictPort: true, // This ensures it crashes if port 5173 is busy (good for debugging)
    port: 5173, 
    watch: {
      usePolling: true // OPTIONAL: Fixes hot-reload issues on some Windows systems
    }
  }
})
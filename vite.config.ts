import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		VitePWA({
			registerType: 'autoUpdate',
			manifest: {
				name: 'Test PWA',
				short_name: 'Test',
				display: 'standalone',
			}
		})
	],
	server: {
    allowedHosts: [
      'blanchi-unconservatively-johanna.ngrok-free.dev'
    ]
  }
})

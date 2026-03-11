// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss', '@vite-pwa/nuxt'],

  css: ['@/assets/styles/main.scss'],
  tailwindcss: {
    cssPath: '@/assets/css/tailwind.css',
    configPath: 'tailwind.config.cjs'
  },
  runtimeConfig: {
    public: {
      supabaseUrl: '',
      supabaseAnonKey: ''
    }
  },
  pwa: {
    registerType: 'autoUpdate',
    includeAssets: ['favicon.ico', 'robots.txt'],
    manifest: {
      name: 'Dev Interview Trainer',
      short_name: 'Interview Trainer',
      description: 'Training app for technical interviews.',
      theme_color: '#111827',
      background_color: '#111827',
      display: 'standalone',
      scope: '/',
      start_url: '/',
      icons: [
        {
          src: '/pwa-192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/pwa-512.png',
          sizes: '512x512',
          type: 'image/png'
        },
        {
          src: '/pwa-512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any maskable'
        }
      ]
    }
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "@/assets/styles/variables" as *;
            @use "@/assets/styles/functions" as *;
            @use "@/assets/styles/mixins" as *;
          `
        }
      }
    }
  },
  app: {
    head: {
      title: 'Dev Interview Trainer',
      meta: [
        {
          name: 'description',
          content: 'Training app for technical interviews.'
        },
        {
          name: 'theme-color',
          content: '#111827'
        }
      ]
    }
  }
});

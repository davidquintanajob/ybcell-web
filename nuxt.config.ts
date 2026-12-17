// nuxt.config.ts
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  runtimeConfig: {
    // Las claves dentro de 'public' son accesibles desde el cliente y el servidor
    public: {
      // El valor por defecto se usará si NUXT_PUBLIC_API_BASE_URL no está definida
      apiBaseUrl: 'http://localhost:8790',
      apiLoginUrl: 'http://localhost:8787',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://ybcell.store',
    },
  },
  nitro: {
    prerender: {
      routes: ['/', '/servicios', '/quienes-somos', '/ubicacion', '/robots.txt', '/sitemap.xml'],
    },
  },
});
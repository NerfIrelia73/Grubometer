// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  ssr: false,
  build: { transpile: ["vuetify"]},
  vite: {
    optimizeDeps: {
      include: []
    },
    build: {
      rollupOptions: {
        external: []
      }
    }
  },
  css: ["@/assets/global.css"]
})

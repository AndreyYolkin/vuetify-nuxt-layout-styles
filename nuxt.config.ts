export default defineNuxtConfig({
  modules: ['vuetify-nuxt-module'],
  compatibilityDate: '2026-12-01',
  vuetify: {
    moduleOptions: {
      // Don't add Vuetify's global styles to every page:
      // `app/layouts/vuetify.vue` imports them.
      styles: { global: false },
    },
    vuetifyOptions: {
      // No icon font, so plain pages load no Vuetify-related CSS at all.
      // Configure icons as usual if your Vuetify pages need them.
      icons: false,
      theme: {
        defaultTheme: 'light',
        themes: {
          light: {
            colors: {
              primary: '#6200EE',
              secondary: '#00897B',
            },
          },
        },
      },
    },
  },
})

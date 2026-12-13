# Vuetify CSS in one Nuxt layout

This example loads Vuetify's CSS only on pages that use one layout. The other pages get no Vuetify CSS. Related issue: [vuetifyjs/nuxt-module#403](https://github.com/vuetifyjs/nuxt-module/issues/403).

It uses [`vuetify-nuxt-module`](https://github.com/vuetifyjs/nuxt-module) 1.0.0-rc.8, Vuetify 4.4 and Nuxt 4.

## How it works

1. `nuxt.config.ts` sets `styles: 'none'`, so the module doesn't add Vuetify's CSS globally.
2. [`app/layouts/vuetify.vue`](app/layouts/vuetify.vue) imports Vuetify's precompiled CSS:

   ```ts
   import 'vuetify/dist/vuetify.css'
   ```

3. Pages that need Vuetify use that layout:

   ```ts
   definePageMeta({ layout: 'vuetify' })
   ```

Theme colours still work. Vuetify builds them at runtime from `vuetifyOptions.theme` and adds them as `<style id="vuetify-theme-stylesheet">`, whatever `styles` is set to. The Vuetify page shows the custom `primary` and `secondary` colours from `nuxt.config.ts`.

## Try it

```sh
npm install
npm run build
npm run preview
```

Open `/` (no Vuetify CSS) and `/vuetify` (Vuetify CSS and theme colours).

Check the isolation in a production build. In `nuxt dev` the plain page gets Vuetify's CSS too, because Nuxt's dev server links the CSS of lazy-loaded layouts and components on every page.

## Things to know

- **Links to Vuetify pages need `no-prefetch`.** By default `<NuxtLink>` prefetches the target page and its layout as soon as the link is visible. That loads Vuetify's CSS on the current page too. See [`app/pages/index.vue`](app/pages/index.vue).
- **Leave the Vuetify pages with a full page load.** CSS loaded in the browser is never removed. After client-side navigation to a Vuetify page, Vuetify's CSS stays when you go back to a plain page. The example links back with `href="/"`. The browser's back button after a client-side visit keeps the CSS.
- **The theme stylesheet is on every page.** The Vuetify plugin is global, so `#vuetify-theme-stylesheet` is added everywhere. It holds the theme's CSS variables, `color-scheme` on `:root` and the `.bg-*` / `.text-*` / `.border-*` classes for theme colours.
- **The whole precompiled bundle is loaded.** About 590 KB (83 KB gzip) for every component, not just the ones the page uses.
- **SASS variables don't apply.** `styles.configFile` settings aren't used for the precompiled CSS.
- **Don't use `import 'vuetify/styles'` for this.** With `styles: 'none'` the module replaces every `vuetify/styles*` import with an empty stylesheet.
- **No icon font.** `icons: false` keeps the default Material Design Icons font off the plain pages. Configure icons as usual if your Vuetify pages need them.

# Vuetify CSS in one Nuxt layout

This example loads Vuetify's CSS only on pages that use one layout. The other pages get no Vuetify CSS. Related issue: [vuetifyjs/nuxt-module#403](https://github.com/vuetifyjs/nuxt-module/issues/403).

It uses [`vuetify-nuxt-module`](https://github.com/vuetifyjs/nuxt-module) 1.0.0-rc.9, Vuetify 4.4 and Nuxt 4.

## How it works

1. `nuxt.config.ts` sets `styles: { global: false }`, so the module doesn't add Vuetify's global styles (reset, typography, utility and colour classes) to every page.
2. [`app/layouts/vuetify.vue`](app/layouts/vuetify.vue) imports them:

   ```ts
   import 'vuetify/styles'
   ```

3. Pages that need Vuetify use that layout:

   ```ts
   definePageMeta({ layout: 'vuetify' })
   ```

Component styles work as usual: each Vuetify component brings its own styles, so a page loads only the styles of the components it uses.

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

- **Use Vuetify components only on pages with that layout.** A component on another page brings its own styles but not the global ones.
- **Links to Vuetify pages need `no-prefetch`.** By default `<NuxtLink>` prefetches the target page and its layout as soon as the link is visible. That loads Vuetify's CSS on the current page too. See [`app/pages/index.vue`](app/pages/index.vue).
- **Leave the Vuetify pages with a full page load.** CSS loaded in the browser is never removed. After client-side navigation to a Vuetify page, Vuetify's CSS stays when you go back to a plain page. The example links back with `href="/"`. The browser's back button after a client-side visit keeps the CSS.
- **The theme stylesheet is on every page.** The Vuetify plugin is global, so `#vuetify-theme-stylesheet` is added everywhere. It holds the theme's CSS variables, `color-scheme` on `:root` and the `.bg-*` / `.text-*` / `.border-*` classes for theme colours.
- **The plain page may download the layout's CSS without applying it.** Nuxt adds `<link rel="prefetch" as="style">` for the CSS of lazy-loaded layouts. The browser can fetch it into its cache when idle; it isn't applied to the page.
- **Size.** On the Vuetify page here: about 190 KB (29 KB gzip) of global styles and 48 KB (7 KB gzip) of component styles.
- **SASS variables.** Add a settings file and the `vuetify/styles` import and the component styles are compiled with it (install `sass-embedded`):

  ```ts
  styles: { configFile: 'assets/settings.scss', global: false },
  ```

- **Vuetify 4 subpaths.** You can import `vuetify/styles/core`, `vuetify/styles/utilities` and `vuetify/styles/colors` separately instead of `vuetify/styles`.
- **No icon font.** `icons: false` keeps the default Material Design Icons font off the plain pages. Configure icons as usual if your Vuetify pages need them.

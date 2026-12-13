<template>
  <h1>Plain page</h1>
  <p>This page uses the default layout and loads no Vuetify CSS.</p>
  <p>
    <!--
      `no-prefetch`: by default NuxtLink prefetches the target page and its
      layout as soon as the link is visible, and that would load Vuetify's CSS
      on this page too.
    -->
    <NuxtLink id="to-vuetify" to="/vuetify" no-prefetch>Open the Vuetify page</NuxtLink>
  </p>
</template>

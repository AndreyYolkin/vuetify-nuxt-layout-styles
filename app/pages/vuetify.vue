<script setup lang="ts">
definePageMeta({ layout: 'vuetify' })
</script>

<template>
  <v-card title="Vuetify page" text="This page uses the vuetify layout, which imports Vuetify's CSS. The colours below come from vuetifyOptions.theme in nuxt.config.ts." class="mb-4" />

  <div class="d-flex ga-2 mb-4">
    <v-btn id="primary-btn" color="primary">Primary</v-btn>
    <v-btn color="secondary">Secondary</v-btn>
    <v-btn color="primary" variant="outlined">Outlined</v-btn>
  </div>

  <!--
    A full page load, not client-side navigation: CSS loaded on the client is
    never removed, so after a client-side visit Vuetify's CSS would stay on
    the plain page.
  -->
  <v-btn id="to-plain" href="/" variant="text">Back to the plain page</v-btn>
</template>

<script setup lang="ts">
// Vuetify's precompiled CSS (every component, ~600 KB). It is imported here,
// so only pages with `layout: 'vuetify'` load it.
import 'vuetify/dist/vuetify.css'
</script>

<template>
  <v-app>
    <v-app-bar color="primary" title="Vuetify layout" />
    <v-main>
      <v-container>
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

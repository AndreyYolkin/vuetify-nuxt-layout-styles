<script setup lang="ts">
// Vuetify's global styles (reset, typography, utility and colour classes).
// They are imported here, so only pages with `layout: 'vuetify'` load them.
// Component styles are added for the components these pages use.
import 'vuetify/styles'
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

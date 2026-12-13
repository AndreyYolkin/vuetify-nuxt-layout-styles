<!-- Plain layout: no Vuetify components and no Vuetify CSS. -->
<template>
  <main class="plain">
    <slot />
  </main>
</template>

<style scoped>
.plain {
  max-width: 640px;
  margin: 48px auto;
  padding: 0 16px;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
}
</style>

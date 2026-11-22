<script setup>
// Shared heading block used by every section. Props: eyebrow, title, subtitle.
defineProps({ eyebrow: String, title: String, subtitle: String })
</script>

<template>
  <header v-reveal class="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
    <span v-if="eyebrow" class="lp-eyebrow">{{ eyebrow }}</span>
    <h2 class="mt-3 text-3xl sm:text-4xl lg:text-5xl">{{ title }}</h2>
    <p v-if="subtitle" class="mx-auto mt-4 max-w-2xl text-base sm:text-lg">{{ subtitle }}</p>
  </header>
</template>

<script setup>
import { useCases } from '../data/content'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-12 sm:py-16">
    <SectionHeader :eyebrow="useCases.eyebrow" :title="useCases.title" :subtitle="useCases.subtitle" />

    <div v-reveal class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <article v-for="u in useCases.items" :key="u.title" class="lp-card lp-card-hover p-6">
        <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5F0FF]">
          <v-icon color="#0071E3" size="26">{{ u.icon }}</v-icon>
        </span>
        <h3 class="mt-5 text-lg">{{ u.title }}</h3>
        <p class="mt-2 text-[15px]">{{ u.text }}</p>
      </article>
    </div>
  </section>
</template>

<script setup>
import { how } from '../data/content'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section id="how" class="mx-auto max-w-6xl px-5 py-12 sm:py-16">
    <SectionHeader :eyebrow="how.eyebrow" :title="how.title" :subtitle="how.subtitle" />

    <div v-reveal class="grid grid-cols-1 gap-5 md:grid-cols-3">
      <article v-for="(s, i) in how.steps" :key="s.title" class="lp-card lp-card-hover p-6">
        <div class="flex items-center justify-between">
          <span class="flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg" :class="s.grad">
            <v-icon color="white" size="24">{{ s.icon }}</v-icon>
          </span>
          <span class="text-4xl font-bold tracking-tighter text-black/8">0{{ i + 1 }}</span>
        </div>
        <h3 class="mt-5 text-lg">{{ s.title }}</h3>
        <p class="mt-3 text-base">{{ s.text }}</p>
      </article>
    </div>
  </section>
</template>

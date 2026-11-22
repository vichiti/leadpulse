<script setup>
import { faq } from '../data/content'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section id="faq" class="mx-auto max-w-3xl px-5 py-12 sm:py-16">
    <SectionHeader :eyebrow="faq.eyebrow" :title="faq.title" />

    <div v-reveal class="lp-card overflow-hidden">
      <v-expansion-panels>
        <v-expansion-panel v-for="item in faq.items" :key="item.q" bg-color="transparent" class="border-b border-black/6 last:border-0">
          <v-expansion-panel-title class="px-6! py-4! text-base! font-semibold! text-[#1D1D1F]">
            {{ item.q }}
          </v-expansion-panel-title>
          <v-expansion-panel-text class="text-base">
            {{ item.a }}
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </div>
  </section>
</template>

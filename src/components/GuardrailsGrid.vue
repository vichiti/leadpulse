<script setup>
import { guardrails } from '../data/content'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section id="guardrails" class="relative py-12 sm:py-16">
    <!-- soft tinted band behind the section -->
    <div class="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#FBFBFD,#EEF2FB_50%,#FBFBFD)]"></div>

    <div class="mx-auto max-w-6xl px-5">
      <SectionHeader :eyebrow="guardrails.eyebrow" :title="guardrails.title" :subtitle="guardrails.subtitle" />

      <div v-reveal class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <article v-for="c in guardrails.cards" :key="c.title" class="lp-card lp-card-hover flex flex-col p-6">
          <span class="flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg" :class="c.grad">
            <v-icon color="white" size="24">{{ c.icon }}</v-icon>
          </span>
          <div class="mt-8 text-sm font-semibold text-[#0071E3]">{{ c.tag }}</div>
          <h3 class="mt-1 text-xl">{{ c.title }}</h3>
          <p class="mt-3 flex-1 text-base">{{ c.text }}</p>
          <code class="mt-6 block rounded-2xl bg-[#F5F5F7] px-4 py-3 font-mono text-[13px] text-[#424245]">{{ c.example }}</code>
        </article>
      </div>
    </div>
  </section>
</template>

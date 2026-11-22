<script setup>
import { site, hero } from '../data/content'
import HeroVisual from './HeroVisual.vue'
</script>

<template>
  <section class="relative overflow-hidden">
    <!-- Soft aurora background -->
    <div class="pointer-events-none absolute inset-0 -z-10">
      <div class="lp-drift absolute -left-24 top-0 h-[460px] w-[460px] rounded-full bg-[#0A84FF]/20 blur-3xl"></div>
      <div class="lp-drift absolute -right-24 top-24 h-[420px] w-[420px] rounded-full bg-[#BF5AC2]/20 blur-3xl" style="animation-delay: -6s"></div>
      <div class="lp-drift absolute left-1/3 top-72 h-[360px] w-[360px] rounded-full bg-[#30D158]/15 blur-3xl" style="animation-delay: -12s"></div>
    </div>

    <div class="mx-auto max-w-5xl px-5 pb-6 pt-6 text-center sm:pt-12">
      <div class="lp-pop lp-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-[#1D1D1F]">
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34C759] opacity-60"></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-[#34C759]"></span>
        </span>
        {{ hero.chip }}
      </div>

      <h1 class="mt-6 text-4xl sm:text-5xl lg:text-6xl">
        {{ hero.titleLine1 }}<br />
        <span class="lp-gradient-text">{{ hero.titleAccent }}</span><br />
        {{ hero.titleLine3 }}
      </h1>

      <p class="mx-auto mt-5 max-w-2xl text-base sm:text-lg">{{ hero.subtitle }}</p>

      <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <v-btn :href="site.telegramUrl" target="_blank" color="primary" height="48" class="w-full px-8 sm:w-auto" prepend-icon="mdi-send">
          {{ hero.primaryCta }}
        </v-btn>
        <v-btn href="#demo" color="primary-container" height="48" class="w-full px-8 text-[#0058B0]! sm:w-auto">
          {{ hero.secondaryCta }}
          <v-icon end>mdi-arrow-down</v-icon>
        </v-btn>
      </div>
    </div>

    <div class="px-5 pt-6"><HeroVisual /></div>

    <!-- Stats -->
    <div class="mx-auto max-w-3xl px-5 pb-16 pt-4">
      <dl v-reveal class="lp-card grid grid-cols-3 divide-x divide-black/8 py-5 sm:py-6">
        <div v-for="s in hero.stats" :key="s.label" class="px-2 sm:px-4">
          <dt class="text-2xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">{{ s.value }}</dt>
          <dd class="mt-1 text-xs sm:text-sm">{{ s.label }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

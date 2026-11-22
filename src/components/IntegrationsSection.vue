<script setup>
import { integrations } from '../data/content'
import SectionHeader from './SectionHeader.vue'
</script>

<template>
  <section id="integrations" class="mx-auto max-w-6xl px-5 py-12 sm:py-16">
    <SectionHeader :eyebrow="integrations.eyebrow" :title="integrations.title" :subtitle="integrations.subtitle" />

    <div v-reveal>
      <!-- Live -->
      <div class="mb-4 flex items-center gap-2 text-[15px] font-semibold text-[#1E7A38]">
        <span class="h-2 w-2 rounded-full bg-[#34C759]"></span>
        Currently Live · {{ integrations.live.length }} Active Connectors
      </div>
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <article v-for="i in integrations.live" :key="i.name" class="lp-card lp-card-hover flex items-start gap-5 p-6">
          <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] shadow-lg" :class="i.grad">
            <v-icon color="white" size="28">{{ i.icon }}</v-icon>
          </span>
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 class="text-xl">{{ i.name }}</h3>
              <span class="inline-flex items-center gap-1 rounded-full bg-[#E3F7E8] px-2.5 py-0.5 text-xs font-semibold text-[#1E7A38]">
                <v-icon size="14">mdi-check-circle</v-icon> Connected
              </span>
            </div>
            <p class="mt-2 text-[15px]">{{ i.text }}</p>
          </div>
        </article>
      </div>

      <!-- Extensible -->
      <div class="mb-4 mt-12 flex items-center gap-2 text-[15px] font-semibold text-[#424245]">
        <v-icon size="18">mdi-puzzle-outline</v-icon>
        Extensible Architecture · Connect Anything
      </div>
      <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div
          v-for="i in integrations.planned"
          :key="i.name"
          class="flex flex-col items-center gap-3 rounded-[28px] border border-dashed border-black/20 bg-white/60 p-6 text-center transition-all duration-300 hover:border-[#0071E3]/50 hover:bg-white hover:shadow-md"
        >
          <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F5F7]">
            <v-icon color="#0071E3" size="26">{{ i.icon }}</v-icon>
          </span>
          <span class="text-[15px] font-semibold text-[#1D1D1F]">{{ i.name }}</span>
          <span class="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6E73]">Plug-in slot</span>
        </div>
      </div>
    </div>
  </section>
</template>

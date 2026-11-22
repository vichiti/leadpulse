<script setup>
import { site, navLinks } from '../data/content'
</script>

<template>
  <!-- Transparent bar; the glass pill inside is the visible nav -->
  <v-app-bar flat height="84" color="transparent" class="pointer-events-none">
    <div class="pointer-events-auto mx-auto w-full max-w-5xl px-4">
      <div class="lp-glass flex h-14 items-center rounded-full pl-5 pr-2 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.18)]">
        <a href="#top" class="flex items-center gap-2.5">
          <span class="lp-grad-brand flex h-8 w-8 items-center justify-center rounded-[10px]">
            <v-icon color="white" size="18">mdi-pulse</v-icon>
          </span>
          <span class="text-[17px] font-semibold tracking-tight text-[#1D1D1F]">{{ site.name }}</span>
        </a>

        <v-spacer />

        <nav class="hidden items-center md:flex">
          <a
            v-for="l in navLinks"
            :key="l.href"
            :href="l.href"
            class="rounded-full px-4 py-2 text-[15px] text-[#424245] transition-colors duration-200 hover:bg-black/5 hover:text-black"
          >
            {{ l.label }}
          </a>
        </nav>

        <v-spacer class="hidden md:block" />

        <v-btn :href="site.telegramUrl" target="_blank" color="primary" height="40" class="hidden px-5 text-[15px]! sm:inline-flex">
          Test Live on Telegram
        </v-btn>

        <v-menu>
          <template #activator="{ props }">
            <v-btn v-bind="props" icon="mdi-menu" variant="text" size="40" class="md:hidden!" aria-label="Open menu" />
          </template>
          <v-list rounded="xl" class="mt-2" min-width="230">
            <v-list-item v-for="l in navLinks" :key="l.href" :href="l.href" :title="l.label" />
            <v-list-item :href="site.telegramUrl" target="_blank" title="Test Live on Telegram" base-color="primary" />
          </v-list>
        </v-menu>
      </div>
    </div>
  </v-app-bar>
</template>

<script setup>
import { site, cta, navLinks, footer } from '../data/content'
</script>

<template>
  <!-- Final CTA banner -->
  <section class="mx-auto max-w-6xl px-5 py-12 sm:py-16">
    <div v-reveal class="relative overflow-hidden rounded-[40px] bg-[linear-gradient(135deg,#0a84ff_0%,#5e5ce6_55%,#bf5ac2_100%)] px-6 py-12 text-center sm:px-12 sm:py-16">
      <div class="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl"></div>
      <div class="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#FF9F0A]/30 blur-3xl"></div>

      <h2 class="relative mx-auto max-w-2xl text-3xl text-white sm:text-5xl">{{ cta.title }}</h2>
      <p class="relative mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg">{{ cta.text }}</p>
      <div class="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <v-btn :href="site.telegramUrl" target="_blank" color="white" height="48" class="w-full px-8 text-[#0058B0]! sm:w-auto" prepend-icon="mdi-send">
          {{ cta.primary }}
        </v-btn>
        <v-btn :href="site.contactUrl" variant="outlined" height="48" class="w-full border-white/60! px-8 text-white! sm:w-auto">
          {{ cta.secondary }}
        </v-btn>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="border-t border-black/8 bg-[#F5F5F7]">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-14 md:grid-cols-[2fr_1fr_1fr]">
      <div>
        <div class="flex items-center gap-2.5">
          <span class="lp-grad-brand flex h-8 w-8 items-center justify-center rounded-[10px]">
            <v-icon color="white" size="18">mdi-pulse</v-icon>
          </span>
          <span class="text-[17px] font-semibold tracking-tight text-[#1D1D1F]">{{ site.name }}</span>
        </div>
        <p class="mt-4 max-w-sm text-[15px]">{{ footer.blurb }}</p>
      </div>

      <div>
        <h4 class="text-[15px]">Explore</h4>
        <ul class="mt-4 space-y-2.5 text-[15px]">
          <li v-for="l in navLinks" :key="l.href"><a :href="l.href" class="transition-colors hover:text-[#0071E3]">{{ l.label }}</a></li>
        </ul>
      </div>

      <div>
        <h4 class="text-[15px]">Get in touch</h4>
        <ul class="mt-4 space-y-2.5 text-[15px]">
          <li><a :href="site.telegramUrl" target="_blank" class="transition-colors hover:text-[#0071E3]">Telegram bot</a></li>
          <li><a :href="`mailto:${site.email}`" class="transition-colors hover:text-[#0071E3]">{{ site.email }}</a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-black/8 py-5 text-center text-xs">
      © {{ new Date().getFullYear() }} {{ site.name }}. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
// Decorative animated phone + floating cards. Text comes from heroDemo in content.js.
import { heroDemo as d } from '../data/content'
</script>

<template>
  <div class="relative mx-auto h-[520px] w-full max-w-4xl">
    <!-- soft glow behind phone -->
    <div class="absolute left-1/2 top-16 h-80 w-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(94,92,230,0.35),rgba(10,132,255,0.18)_50%,transparent_70%)] blur-2xl"></div>

    <!-- Phone -->
    <div class="lp-float absolute left-1/2 top-0 w-[260px] -translate-x-1/2 rounded-[46px] bg-[#1D1D1F] p-[9px] shadow-[0_40px_80px_-24px_rgba(30,30,80,0.45)]">
      <div class="overflow-hidden rounded-[38px] bg-white">
        <!-- Telegram header -->
        <div class="flex items-center gap-3 bg-[linear-gradient(135deg,#2AABEE,#229ED9)] px-4 pb-3 pt-6 text-white">
          <span class="flex h-9 w-9 items-center justify-center rounded-full bg-white/25"><v-icon color="white" size="20">mdi-send</v-icon></span>
          <div class="text-left leading-tight">
            <div class="text-[15px] font-semibold">{{ d.botName }}</div>
            <div class="text-xs opacity-80">bot · online</div>
          </div>
        </div>

        <!-- Chat -->
        <div class="flex h-[330px] flex-col justify-end gap-2.5 bg-[#EEF3F9] p-3 text-left">
          <div class="lp-pop flex justify-end" style="animation-delay: 0.5s">
            <div class="max-w-[85%] rounded-2xl rounded-br-md bg-[linear-gradient(135deg,#0a84ff,#0071e3)] px-3 py-2 text-[13px] leading-snug text-white">{{ d.user }}</div>
          </div>
          <div class="lp-pop flex" style="animation-delay: 1.6s">
            <div class="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[13px] leading-snug text-[#1D1D1F] shadow-sm">{{ d.bot }}</div>
          </div>
          <div class="lp-pop flex justify-center" style="animation-delay: 2.6s">
            <div class="flex items-center gap-1.5 rounded-full bg-[#E3F7E8] px-3 py-1 text-[11px] font-medium text-[#1E7A38]">
              <v-icon size="14" color="#1E7A38">mdi-check-circle</v-icon> Lead synced to HubSpot
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 border-t border-black/5 bg-white p-3">
          <div class="flex-1 rounded-full bg-[#F5F5F7] px-3 py-2 text-xs text-[#8E8E93]">Message</div>
          <span class="flex h-8 w-8 items-center justify-center rounded-full bg-[#0071E3]"><v-icon color="white" size="16">mdi-send</v-icon></span>
        </div>
      </div>
    </div>

    <!-- Floating: guardrail -->
    <div class="lp-float lp-glass absolute left-2 top-28 hidden w-60 rounded-3xl p-4 text-left shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] md:block" style="animation-delay: -2s">
      <div class="flex items-center gap-3">
        <span class="lp-grad-green flex h-10 w-10 items-center justify-center rounded-xl"><v-icon color="white" size="22">mdi-shield-check</v-icon></span>
        <div class="leading-tight">
          <div class="text-[15px] font-semibold text-[#1D1D1F]">{{ d.guard.title }}</div>
          <div class="text-xs text-[#6E6E73]">{{ d.guard.text }}</div>
        </div>
      </div>
    </div>

    <!-- Floating: CRM card -->
    <div class="lp-float lp-glass absolute right-2 top-60 hidden w-64 rounded-3xl p-4 text-left shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] md:block" style="animation-delay: -4s">
      <div class="flex items-center gap-3">
        <span class="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5F0FF] text-sm font-semibold text-[#002D5C]">{{ d.crm.initials }}</span>
        <div class="min-w-0 leading-tight">
          <div class="text-[15px] font-semibold text-[#1D1D1F]">{{ d.crm.name }}</div>
          <div class="text-xs text-[#6E6E73]">{{ d.crm.company }}</div>
        </div>
      </div>
      <div class="mt-3 flex items-center gap-1.5 text-xs text-[#424245]">
        <v-icon size="14">mdi-email-outline</v-icon><span class="truncate">{{ d.crm.email }}</span><v-icon size="14" color="success">mdi-check-circle</v-icon>
      </div>
      <div class="mt-3 flex gap-2">
        <span class="rounded-full bg-[#E5F0FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#002D5C]">NEW</span>
        <span class="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#424245]">Telegram</span>
      </div>
    </div>
  </div>
</template>

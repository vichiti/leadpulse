<script setup>
import { ref, computed, nextTick, watch } from 'vue'
import { scenarios, pipelineSteps, crmFields, demoSection } from '../data/content'
import { useSandbox } from '../composables/useSandbox'
import SectionHeader from './SectionHeader.vue'

const { messages, step, failedStep, status, record, blockReason, typing, busy, runPreset, runCustom, reset } = useSandbox()

const draft = ref('')
const activeId = ref(null)
const chatEl = ref(null)

const fullName = computed(() => (record.value ? `${record.value.firstName} ${record.value.lastName}`.trim() : ''))
const initials = computed(() => (fullName.value ? fullName.value.split(' ').map((w) => w[0]).join('').slice(0, 2) : '?'))

function send() {
  if (!draft.value.trim() || busy.value) return
  activeId.value = null
  runCustom(draft.value)
  draft.value = ''
}
function pick(id) {
  if (busy.value) return
  activeId.value = id
  runPreset(id)
}
function clear() {
  reset()
  activeId.value = null
}

// 'idle' | 'active' | 'done' | 'failed'
function stepState(id) {
  if (failedStep.value === id) return 'failed'
  if (step.value > id || (step.value === id && status.value !== 'processing')) return 'done'
  if (step.value === id) return 'active'
  return 'idle'
}
const stepStyle = {
  idle: { box: 'border-black/8 bg-white', icon: 'bg-[#F5F5F7] text-[#8E8E93]', sub: 'Waiting' },
  active: { box: 'border-[#FF9F0A]/40 bg-[#FFF8EB]', icon: 'bg-[#FF9F0A] text-white animate-pulse', sub: 'Working…' },
  done: { box: 'border-[#34C759]/30 bg-[#EFFAF1]', icon: 'bg-[#34C759] text-white', sub: 'Passed' },
  failed: { box: 'border-[#FF3B30]/30 bg-[#FFF0EF]', icon: 'bg-[#FF3B30] text-white', sub: 'Blocked' },
}

// keep chat scrolled to the bottom
watch([messages, typing], async () => {
  await nextTick()
  if (chatEl.value) chatEl.value.scrollTop = chatEl.value.scrollHeight
}, { deep: true })
</script>

<template>
  <section id="demo" class="mx-auto max-w-6xl px-5 py-12 sm:py-16">
    <SectionHeader :eyebrow="demoSection.eyebrow" :title="demoSection.title" :subtitle="demoSection.subtitle" />

    <div v-reveal class="rounded-[36px] border border-black/6 bg-[#F5F5F7] p-3 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.25)] sm:p-6">
      <!-- Scenario presets -->
      <div class="mb-5 flex flex-wrap justify-center gap-2 sm:mb-6">
        <button
          v-for="s in scenarios"
          :key="s.id"
          :disabled="busy"
          class="rounded-full px-4 py-2.5 text-[15px] font-medium transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50"
          :class="activeId === s.id
            ? 'bg-[#0071E3] text-white shadow-lg shadow-[#0071E3]/30'
            : 'bg-white text-[#1D1D1F] shadow-sm hover:shadow-md'"
          @click="pick(s.id)"
        >
          {{ s.label }}
        </button>
        <button
          v-if="status !== 'idle'"
          :disabled="busy"
          class="rounded-full px-4 py-2.5 text-[15px] font-medium text-[#0071E3] hover:bg-white/70 disabled:opacity-50"
          @click="clear"
        >
          Reset
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_15rem_minmax(0,1fr)] lg:gap-5">
        <!-- LEFT: Telegram chat -->
        <div class="flex min-h-[27rem] flex-col overflow-hidden rounded-[28px] bg-white shadow-sm">
          <div class="flex items-center gap-3 border-b border-black/5 px-5 py-4">
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2AABEE,#229ED9)]">
              <v-icon color="white" size="22">mdi-send</v-icon>
            </span>
            <div class="leading-tight">
              <div class="text-[15px] font-semibold text-[#1D1D1F]">LeadPulse Bot</div>
              <div class="text-xs text-[#34A853]">bot · online</div>
            </div>
          </div>

          <div ref="chatEl" class="flex-1 space-y-3 overflow-y-auto bg-[#F2F6FB] p-4">
            <p v-if="!messages.length" class="pt-24 text-center text-[15px] text-[#8E8E93]">
              Choose a scenario above,<br />or type a message below.
            </p>

            <div v-for="(m, i) in messages" :key="i" class="lp-pop flex" :class="m.from === 'user' ? 'justify-end' : 'justify-start'">
              <div
                class="max-w-[88%] px-4 py-2.5 text-[15px] leading-snug"
                :class="m.from === 'user'
                  ? 'rounded-[20px] rounded-br-md bg-[linear-gradient(135deg,#0a84ff,#0071e3)] text-white'
                  : 'rounded-[20px] rounded-bl-md bg-white text-[#1D1D1F] shadow-sm'"
              >
                {{ m.text }}
                <div class="mt-1 text-right text-[11px] opacity-60">{{ m.time }}</div>
              </div>
            </div>

            <div v-if="typing" class="flex">
              <div class="rounded-[20px] rounded-bl-md bg-white px-4 py-3 shadow-sm">
                <span class="lp-dots"><span></span><span></span><span></span></span>
              </div>
            </div>
          </div>

          <form class="flex items-center gap-2 border-t border-black/5 bg-white p-3" @submit.prevent="send">
            <input
              v-model="draft"
              type="text"
              placeholder="Type a message…"
              :disabled="busy"
              class="min-w-0 flex-1 rounded-full bg-[#F5F5F7] px-4 py-2.5 text-[15px] outline-none placeholder:text-[#8E8E93] focus:ring-2 focus:ring-[#0071E3]/40 disabled:opacity-60"
            />
            <v-btn type="submit" icon="mdi-arrow-up" color="primary" size="40" :disabled="busy || !draft.trim()" aria-label="Send" />
          </form>
        </div>

        <!-- MIDDLE: pipeline -->
        <div class="flex flex-col justify-center gap-2">
          <template v-for="(p, i) in pipelineSteps" :key="p.id">
            <div class="flex items-center gap-3 rounded-[22px] border p-3.5 shadow-sm transition-colors duration-500" :class="stepStyle[stepState(p.id)].box">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-500" :class="stepStyle[stepState(p.id)].icon">
                <v-icon size="20">{{ stepState(p.id) === 'done' ? 'mdi-check' : stepState(p.id) === 'failed' ? 'mdi-close' : p.icon }}</v-icon>
              </span>
              <div class="min-w-0 leading-tight">
                <div class="text-[15px] font-semibold text-[#1D1D1F]">{{ i + 1 }}. {{ p.label }}</div>
                <div class="mt-0.5 text-xs text-[#6E6E73]">{{ stepState(p.id) === 'idle' ? p.sub : stepStyle[stepState(p.id)].sub }}</div>
              </div>
            </div>
            <v-icon v-if="i < pipelineSteps.length - 1" size="20" color="#C7C7CC" class="self-center rotate-90">mdi-chevron-right</v-icon>
          </template>
        </div>

        <!-- RIGHT: HubSpot contact -->
        <div class="flex min-h-[27rem] flex-col overflow-hidden rounded-[28px] bg-white shadow-sm">
          <div class="flex items-center justify-between border-b border-black/5 px-5 py-4">
            <div class="flex items-center gap-3">
              <span class="lp-grad-hubspot flex h-10 w-10 items-center justify-center rounded-xl">
                <v-icon color="white" size="22">mdi-hubspot</v-icon>
              </span>
              <div class="leading-tight">
                <div class="text-[15px] font-semibold text-[#1D1D1F]">HubSpot CRM</div>
                <div class="text-xs text-[#6E6E73]">Contact record</div>
              </div>
            </div>
            <span v-if="status === 'ok'" class="rounded-full bg-[#E3F7E8] px-3 py-1 text-xs font-semibold text-[#1E7A38]">Synced</span>
            <span v-else-if="status === 'missing'" class="rounded-full bg-[#FFF3DC] px-3 py-1 text-xs font-semibold text-[#9A5B00]">Needs email</span>
          </div>

          <div class="flex-1 p-5">
            <!-- Blocked -->
            <div v-if="status === 'blocked'" class="lp-pop rounded-3xl bg-[#FFE5E3] p-5 text-[#8C1D18]">
              <div class="flex items-center gap-2 font-semibold"><v-icon size="22">mdi-shield-alert</v-icon> Guardrail Rejection</div>
              <p class="mt-2 text-[15px] leading-snug">{{ blockReason }}</p>
            </div>

            <!-- Record -->
            <div v-else-if="record" class="lp-pop">
              <div class="flex items-center gap-3 pb-4">
                <span class="flex h-14 w-14 items-center justify-center rounded-full bg-[#E5F0FF] text-lg font-semibold text-[#002D5C]">{{ initials }}</span>
                <div class="min-w-0">
                  <div class="truncate text-xl font-semibold tracking-tight text-[#1D1D1F]">{{ fullName || 'Unknown contact' }}</div>
                  <div class="text-xs">First: {{ record.firstName || '—' }} · Last: {{ record.lastName || '—' }}</div>
                </div>
              </div>

              <dl class="divide-y divide-black/6 border-t border-black/6">
                <div v-for="f in crmFields" :key="f.key" class="flex items-center justify-between gap-3 py-3">
                  <dt class="flex items-center gap-2 text-[13px]">
                    <v-icon size="16">{{ f.icon }}</v-icon>{{ f.label }}
                  </dt>
                  <dd v-if="record[f.key]" class="flex min-w-0 items-center gap-1.5 text-[15px] font-medium text-[#1D1D1F]">
                    <span class="truncate">{{ record[f.key] }}</span>
                    <v-icon size="16" color="success">mdi-check-circle</v-icon>
                  </dd>
                  <dd v-else class="text-[13px] text-[#AEAEB2]">Not provided</dd>
                </div>
                <div class="flex items-center justify-between py-3">
                  <dt class="text-[13px]">Lead Status</dt>
                  <dd class="rounded-full bg-[#E5F0FF] px-2.5 py-0.5 text-xs font-semibold text-[#002D5C]">NEW</dd>
                </div>
                <div class="flex items-center justify-between py-3">
                  <dt class="text-[13px]">Source</dt>
                  <dd class="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-xs font-semibold text-[#424245]">Telegram</dd>
                </div>
              </dl>
            </div>

            <!-- Idle -->
            <div v-else class="flex h-full flex-col items-center justify-center pt-16 text-center text-[15px] text-[#8E8E93]">
              <v-icon size="40" color="#D1D1D6">mdi-account-box-outline</v-icon>
              <p class="mt-3">{{ busy ? 'Extracting fields…' : 'The CRM record will appear here.' }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

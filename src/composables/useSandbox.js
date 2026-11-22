import { ref, computed, onBeforeUnmount } from 'vue'
import { scenarios, disposableDomains } from '../data/content'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// Very small rule-based parser, only used for custom typed messages.
function parseCustom(text) {
  const email = (text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/) || [''])[0]
  const phone = (text.match(/\+?\d[\d\s-]{8,}\d/) || [''])[0]
  const name = (text.match(/(?:i am|i'm|my name is|mera naam|this is)\s+([A-Z][a-z]+)(?:\s+([A-Z][a-z]+))?/i) || [])
  const company = (text.match(/\b(?:from|at|of|me)\s+([A-Z][\w&]+(?:\s[A-Z][\w&]+)*)/) || [])[1] || ''
  const title = (text.match(/\b(CEO|CTO|CFO|Founder|Co-founder|Director|Manager|Head of \w+|VP)\b/i) || [])[0] || ''
  return {
    firstName: name[1] || '',
    lastName: name[2] || '',
    email,
    company,
    jobTitle: title,
    phone: phone.trim(),
  }
}

export function useSandbox() {
  const messages = ref([]) // { from: 'user' | 'bot', text }
  const step = ref(0) // 0 idle, 1..3 = active pipeline step
  const failedStep = ref(0) // step that failed (0 = none)
  const status = ref('idle') // idle | processing | ok | missing | blocked
  const record = ref(null)
  const blockReason = ref('')
  const typing = ref(false)
  const push = (from, text) =>
    messages.value.push({ from, text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })
  const busy = computed(() => status.value === 'processing')
  let alive = true
  onBeforeUnmount(() => (alive = false))

  function reset() {
    messages.value = []
    step.value = 0
    failedStep.value = 0
    status.value = 'idle'
    record.value = null
    blockReason.value = ''
  }

  async function run(text, scenario) {
    if (busy.value || !text.trim()) return
    reset()
    push('user', text)
    status.value = 'processing'

    // Decide outcome (preset or custom)
    let type, result, reply, reason
    if (scenario) {
      ;({ type, result, botReply: reply, reason } = scenario)
    } else {
      const parsed = parseCustom(text)
      const domain = parsed.email.split('@')[1]?.toLowerCase()
      if (domain && disposableDomains.includes(domain)) {
        type = 'blocked'
        reason = `Disposable email domain detected (${domain}). Lead was not sent to the CRM.`
        reply = 'Sorry, please share a valid business email address.'
      } else if (!parsed.email) {
        type = 'missing'
        result = parsed
        reply = 'Thanks! What email address can we reach you on?'
      } else {
        type = 'ok'
        result = parsed
        reply = 'Thanks! Your details are saved. Our team will reach out shortly.'
      }
    }

    // Step 1: guardrail
    typing.value = true
    step.value = 1
    await wait(700)
    if (!alive) return
    if (type === 'blocked') {
      failedStep.value = 1
      blockReason.value = reason
      status.value = 'blocked'
      typing.value = false
      push('bot', reply)
      return
    }
    // Step 2: extraction
    step.value = 2
    await wait(900)
    if (!alive) return
    record.value = result
    // Step 3: sync
    step.value = 3
    await wait(800)
    if (!alive) return
    typing.value = false
    status.value = type
    push('bot', reply)
  }

  const runPreset = (id) => run(scenarios.find((s) => s.id === id).message, scenarios.find((s) => s.id === id))
  const runCustom = (text) => run(text, null)

  return { messages, step, failedStep, status, record, blockReason, typing, busy, runPreset, runCustom, reset }
}

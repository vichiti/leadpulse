// ONE place for all text and settings.
// To add/remove a nav link, scenario, card, FAQ or integration: add/delete one object below.

export const site = {
  name: 'LeadPulse AI',
  telegramUrl: 'https://t.me/deal_desk_crm_bot', // <- put your bot link here
  contactUrl: 'mailto:hello@example.com?subject=Custom%20CRM%20integration',
  email: 'hello@example.com',
}

export const navLinks = [
  { label: 'Live Demo', href: '#demo' },
  { label: 'How It Works', href: '#how' },
  { label: 'Guardrails', href: '#guardrails' },
  { label: 'Integrations', href: '#integrations' },
]

export const hero = {
  chip: 'Live Production: Telegram + HubSpot CRM',
  titleLine1: 'Turn messy chats into',
  titleAccent: 'clean CRM leads.',
  titleLine3: 'In under 3 seconds.',
  subtitle:
    'Qualify leads 24/7 straight from natural conversation. No rigid forms, no per-seat automation taxes. Just verified contacts, landing in your CRM.',
  primaryCta: 'Try Live Bot on Telegram',
  secondaryCta: 'Explore Interactive Sandbox',
  stats: [
    { value: '< 3s', label: 'Message to CRM record' },
    { value: '24/7', label: 'Always-on qualification' },
    { value: '0', label: 'Guessed email addresses' },
  ],
}

// The animated phone + floating cards in the hero (purely decorative)
export const heroDemo = {
  botName: 'LeadPulse Bot',
  user: "Hi, I'm Priya from Acme Logistics. Need a quote for 200 seats. priya@acmelogistics.com",
  bot: 'Thanks Priya! Your details are saved. Our team will reach out shortly.',
  guard: { title: 'Guardrail passed', text: 'Valid business email' },
  crm: { name: 'Priya Sharma', initials: 'PS', company: 'Acme Logistics', email: 'priya@acmelogistics.com' },
}

export const demoSection = {
  eyebrow: 'Live demo',
  title: 'Try it yourself.',
  subtitle: 'Pick a scenario or type your own message and watch the pipeline run. Nothing leaves your browser.',
}

// Pipeline steps shown in the sandbox
export const pipelineSteps = [
  { id: 1, label: 'Input Guardrail', sub: 'Spam & domain checks', icon: 'mdi-shield-check-outline' },
  { id: 2, label: 'Gemini Extraction', sub: 'Fields from free text', icon: 'mdi-star-four-points-outline' },
  { id: 3, label: 'Pydantic & HubSpot Sync', sub: 'Validate, then create', icon: 'mdi-database-check-outline' },
]

// Preset chips in the sandbox. type: 'ok' | 'missing' | 'blocked'
export const scenarios = [
  {
    id: 'full',
    label: 'Full B2B Inquiry',
    message:
      "Hi, I'm Priya Sharma, Head of Procurement at Acme Logistics. We want a quote for 200 seats. Reach me at priya.sharma@acmelogistics.com or +91 98765 43210.",
    type: 'ok',
    result: {
      firstName: 'Priya',
      lastName: 'Sharma',
      email: 'priya.sharma@acmelogistics.com',
      company: 'Acme Logistics',
      jobTitle: 'Head of Procurement',
      phone: '+91 98765 43210',
    },
    botReply: 'Thanks Priya! Your details are saved. Our team will reach out shortly.',
  },
  {
    id: 'hinglish',
    label: 'Messy Hinglish / Partial Info',
    message:
      'bhai mera naam Rahul Verma hai, Zenith Retail me ops manager hu. pricing bhej do. rahul@zenithretail.in',
    type: 'ok',
    result: {
      firstName: 'Rahul',
      lastName: 'Verma',
      email: 'rahul@zenithretail.in',
      company: 'Zenith Retail',
      jobTitle: 'Operations Manager',
      phone: '',
    },
    botReply: 'Shukriya Rahul! Pricing aapko email par bhej diya jayega.',
  },
  {
    id: 'missing',
    label: 'Missing Email Follow-up',
    message: "Hello, I'm Ananya Iyer from BrightPath Edu. Interested in a demo next week.",
    type: 'missing',
    result: {
      firstName: 'Ananya',
      lastName: 'Iyer',
      email: '',
      company: 'BrightPath Edu',
      jobTitle: '',
      phone: '',
    },
    botReply: 'Nice to meet you Ananya! What email should we send the demo invite to?',
  },
  {
    id: 'spam',
    label: 'Blocked Disposable / Spam Email',
    message: 'Free offer! Contact me: john.doe@mailinator.com',
    type: 'blocked',
    result: null,
    reason: 'Disposable email domain detected (mailinator.com). Lead was not sent to the CRM.',
    botReply: 'Sorry, please share a valid business email address.',
  },
]

// Domains blocked by the sandbox guardrail for custom messages
export const disposableDomains = [
  'mailinator.com', 'tempmail.com', '10minutemail.com', 'guerrillamail.com',
  'yopmail.com', 'trashmail.com', 'sharklasers.com', 'throwawaymail.com',
]

// CRM fields shown in the HubSpot card (add/remove a row here)
export const crmFields = [
  { key: 'email', label: 'Email', icon: 'mdi-email-outline' },
  { key: 'company', label: 'Company', icon: 'mdi-domain' },
  { key: 'jobTitle', label: 'Job Title', icon: 'mdi-briefcase-outline' },
  { key: 'phone', label: 'Phone', icon: 'mdi-phone-outline' },
]

export const how = {
  eyebrow: 'How it works',
  title: 'From first message to CRM record. Automatically.',
  subtitle: 'Three steps, no forms, no manual data entry.',
  steps: [
    { icon: 'mdi-message-text-outline', grad: 'lp-grad-brand', title: 'Customer chats', text: 'A prospect messages your Telegram bot in plain, natural language, in any style.' },
    { icon: 'mdi-star-four-points-outline', grad: 'lp-grad-warm', title: 'AI extracts', text: 'Gemini pulls out name, company, role, email and phone, and only what was actually said.' },
    { icon: 'mdi-database-check-outline', grad: 'lp-grad-green', title: 'CRM updated', text: 'A validated contact is created in HubSpot with status NEW and the source tagged.' },
  ],
}

export const guardrails = {
  eyebrow: 'Guardrails',
  title: 'Three layers between a message and your CRM.',
  subtitle: 'Every message is checked before a single record is created.',
  cards: [
    {
      tag: 'Layer 1',
      icon: 'mdi-brain',
      grad: 'lp-grad-warm',
      title: 'Anti-Hallucination Engine',
      text: 'The model only extracts what the customer actually wrote. If an email is missing, it asks for it. It never guesses one.',
      example: 'email: null → "What email should we use?"',
    },
    {
      tag: 'Layer 2',
      icon: 'mdi-shield-lock-outline',
      grad: 'lp-grad-brand',
      title: 'Pydantic Schema & Disposable Domain Blocker',
      text: 'Strict typed validation on every field, plus a blocklist of throwaway email domains, keeps junk out of your pipeline.',
      example: 'mailinator.com → rejected',
    },
    {
      tag: 'Layer 3',
      icon: 'mdi-filter-check-outline',
      grad: 'lp-grad-green',
      title: 'Zero-Cost Deterministic Pre-Filtering',
      text: 'Cheap rule-based checks run before any AI call, so spam never burns tokens or budget.',
      example: 'rules first → AI only if clean',
    },
  ],
}

export const useCases = {
  eyebrow: 'Use cases',
  title: 'Built for every inbox that sells.',
  subtitle: 'Anywhere customers start with a message instead of a form.',
  items: [
    { icon: 'mdi-handshake-outline', title: 'Inbound sales', text: 'Capture quote requests the moment they arrive, even at 2 AM.' },
    { icon: 'mdi-account-group-outline', title: 'Agencies', text: 'Turn client enquiries into tidy, assigned CRM contacts.' },
    { icon: 'mdi-calendar-star', title: 'Events & webinars', text: 'Register interested attendees straight from chat.' },
    { icon: 'mdi-home-city-outline', title: 'Local services', text: 'Real estate, clinics and coaching: qualify before you call back.' },
  ],
}

export const integrations = {
  eyebrow: 'Integrations',
  title: 'Plug in the tools you already use.',
  subtitle: 'Two connectors are live today. The architecture is modular, so adding another is a small job.',
  live: [
    { icon: 'mdi-send', grad: 'bg-[#229ED9]', name: 'Telegram Bot API', text: 'Receives customer messages and replies instantly.' },
    { icon: 'mdi-hubspot', grad: 'lp-grad-hubspot', name: 'HubSpot CRM', text: 'Creates and updates contacts with clean, structured fields.' },
  ],
  planned: [
    { icon: 'mdi-whatsapp', name: 'WhatsApp Cloud API' },
    { icon: 'mdi-database-outline', name: 'PostgreSQL / MySQL' },
    { icon: 'mdi-google-spreadsheet', name: 'Google Sheets' },
    { icon: 'mdi-domain', name: 'Zoho / ERPNext' },
  ],
}

export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions, answered.',
  items: [
    { q: 'What if the customer writes in a mix of languages?', a: 'The extraction model reads natural, messy text, including mixed languages like Hinglish, and still pulls out the right fields.' },
    { q: 'What happens when someone does not share an email?', a: 'The bot never guesses. It asks a short follow-up question and only creates a complete record once the email is provided.' },
    { q: 'How are spam and throwaway emails handled?', a: 'Rule-based checks run first, before any AI call. Disposable domains are rejected instantly and never reach your CRM.' },
    { q: 'Can you connect my CRM or database?', a: 'Yes. Telegram and HubSpot are live today, and WhatsApp, SQL databases, Google Sheets and Zoho / ERPNext plug into the same modular architecture.' },
  ],
}

export const cta = {
  title: 'See it capture a real lead.',
  text: 'Chat with the live Telegram agent, or tell us which CRM you use and we will plug it in.',
  primary: 'Test Live on Telegram',
  secondary: 'Request Custom Integration',
}

export const footer = {
  blurb: 'AI lead qualification that turns chat conversations into clean, verified CRM records.',
}

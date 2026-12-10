export const PHONE_DISPLAY = '+91-82877 05632'
export const WHATSAPP_NUMBER = '918287705632'

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const NAV_LINKS = [
  { label: 'The Shift', href: '#shift' },
  { label: 'Javanese Magnetism', href: '#philosophy' },
  { label: 'Offerings', href: '#offerings' },
  { label: 'Guide', href: '#guide' },
  { label: 'FAQ', href: '#faq' },
] as const

export type OfferingId = 'healing' | 'javanese' | 'reset'
export type IntentionId = 'all' | 'stress' | 'learn' | 'presence'

export const INTENTIONS: { id: IntentionId; label: string; match?: OfferingId }[] = [
  { id: 'all', label: 'All' },
  { id: 'stress', label: 'Stress & Relief', match: 'healing' },
  { id: 'learn', label: 'Learn Magnetism', match: 'javanese' },
  { id: 'presence', label: 'Presence & Clarity', match: 'reset' },
]

export type Offering = {
  id: OfferingId
  title: string
  image: string
  imageAlt: string
  badge: string
  summary: string
  points: string[]
  cta: string
  signature?: boolean
}

export const OFFERINGS: Offering[] = [
  {
    id: 'healing',
    title: '1-on-1 Magnetism Healing',
    image: '/images/bio-magnetic.png',
    imageAlt: 'Open palms resting in calm meditation in warm light',
    badge: 'Online & In-Person · 60 min',
    summary: 'A personal session to release energetic heaviness and restore natural bio-magnetic flow.',
    points: [
      'Gentle intake to understand your current state',
      'Guided bio-magnetic realignment',
      'Release of stress and stagnant energy',
      'Simple aftercare practices to carry forward',
    ],
    cta: 'Book Healing Session',
  },
  {
    id: 'javanese',
    title: 'The Ultimate Javanese Magnetism',
    image: '/images/javanese.png',
    imageAlt: 'Tranquil Javanese temple courtyard at golden hour',
    badge: 'Structured Training · Cohort',
    summary: 'A time-honoured path to awaken inner magnetic presence and conscious energy mastery.',
    points: [
      'Foundations of Javanese magnetic discipline',
      'Breath, stillness and presence practices',
      'Experiential, mentor-guided sessions',
      'Pathway to practise with others ethically',
    ],
    cta: 'Apply / Book Call',
    signature: true,
  },
  {
    id: 'reset',
    title: 'Personal Energy & Aura Reset',
    image: '/images/aura-reset.png',
    imageAlt: 'Person breathing deeply among green ferns in sunlight',
    badge: 'Online & In-Person · 45 min',
    summary: 'A focused clearing for mental fatigue, inner noise and a scattered sense of self.',
    points: [
      'Clearing of mental and energetic fatigue',
      'Rebalancing of personal presence',
      'Grounding for calm, focused clarity',
      'A short daily ritual to stay centred',
    ],
    cta: 'Book Reset Session',
  },
]

export const SHIFT_CARDS = [
  {
    title: 'Mental Space',
    before: 'Overthinking and constant inner noise that never quite switches off.',
    after: 'Calm, focused clarity — thoughts settle and attention returns to you.',
  },
  {
    title: 'Energetic Weight',
    before: 'Unexplained fatigue and a heavy, stagnant feeling through the day.',
    after: 'A lighter, revitalised daily flow with steady, sustainable energy.',
  },
  {
    title: 'Personal Presence',
    before: 'A restless, guarded aura that keeps people and opportunities at a distance.',
    after: 'Centred confidence and a natural, effortless magnetism others feel.',
  },
] as const

export const CHAPTERS = [
  {
    title: 'Natural Bio-Magnetic Flow',
    body: 'How subtle energetic alignment directly shapes peace, focus, and daily resilience — and why small shifts in your field change how every day feels.',
  },
  {
    title: 'The Ultimate Javanese Magnetism',
    body: 'A dedicated, time-honoured path to awaken inner magnetic presence, deep stillness, and conscious energy mastery — taught step by step, with care.',
  },
  {
    title: 'Awareness Without Fear',
    body: 'Practical, honest guidance. Zero superstition, zero fear-based claims — only grounded awareness you can understand and feel for yourself.',
  },
  {
    title: 'Sustainable Daily Harmony',
    body: 'Simple conscious practices you can carry effortlessly into everyday life, so the calm you find in session stays with you long after.',
  },
] as const

export const TESTIMONIALS = [
  {
    name: 'Hemant S.',
    tag: 'Magnetism Healing Session',
    quote:
      'I came in carrying months of exhaustion I could not explain. After two sessions the heaviness lifted — I sleep better and think more clearly. Grounded, honest, and genuinely calming.',
  },
  {
    name: 'Riya G.',
    tag: 'Personal Energy & Aura Reset',
    quote:
      'There was no fear, no drama — just a calm explanation of what I was feeling and a gentle reset. I walked out lighter and noticeably more present with my family.',
  },
  {
    name: 'Prateek R.',
    tag: 'The Ultimate Javanese Magnetism',
    quote:
      'The Javanese Magnetism training changed how I hold myself in every room. The practices are simple, but the stillness they build is profound. Truly a signature program.',
  },
  {
    name: 'Pragyanshu J.',
    tag: 'Online Magnetism Healing',
    quote:
      'I was sceptical about an online session, yet the shift was unmistakable. Clear guidance, practical aftercare, and a sense of calm that has stayed with me for weeks.',
  },
] as const

export const FAQS = [
  {
    q: 'What does a Magnetism Healing session feel like?',
    a: 'Most people describe a deep, quiet calm — a gentle warmth or lightness as tension releases. You stay fully clothed and comfortable throughout. Nothing is forced; the session simply helps your natural bio-magnetic flow settle back into balance.',
  },
  {
    q: 'What makes The Ultimate Javanese Magnetism unique?',
    a: 'It is a structured, time-honoured discipline focused on awakening your own inner magnetic presence rather than relying on an outside healer. Through breath, stillness and mentor-guided practice, you learn conscious energy mastery you keep for life.',
  },
  {
    q: 'Is an online session as effective as in-person?',
    a: 'Yes. Magnetic alignment works through focused awareness, so distance is not a barrier. Many clients prefer online sessions from the comfort of home. In-person sessions are available in Greater Noida for those who want them.',
  },
  {
    q: 'Is your approach ethical and fear-free?',
    a: 'Completely. There are no fear-based claims, no superstition and no pressure. Every session is non-invasive and explained clearly. Magnetism Healing complements — never replaces — professional medical care.',
  },
  {
    q: 'How should I prepare for my first session?',
    a: 'Wear comfortable clothing, stay hydrated, and choose a quiet space if joining online. Arrive with an open mind and a sense of what you would like to feel more of. That is all you need.',
  },
] as const

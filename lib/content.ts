export const PHONE_DISPLAY = '+91-82877 05632'
export const WHATSAPP_NUMBER = '918287705632'

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const NAV_LINKS = [
  { label: 'About UJM', href: '#shift' },
  { label: 'UJM Framework', href: '#philosophy' },
  { label: 'Sessions & Training', href: '#offerings' },
  { label: 'About Sandeep', href: '#guide' },
  { label: 'FAQ', href: '#faq' },
] as const

export type OfferingId = 'healing' | 'javanese' | 'reset' | 'training'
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
    summary: 'A supportive spiritual-wellness session using selected magnetism practices for relaxation and personal reflection.',
    points: [
      'Gentle intake to understand your current state',
      'A conversation about your intentions',
      'Selected magnetism practices, with consent',
      'Time for reflection and personal aftercare',
    ],
    cta: 'Book Healing Session',
  },
  {
    id: 'javanese',
    title: 'The Ultimate Javanese Magnetism',
    image: '/images/javanese.png',
    imageAlt: 'Tranquil Javanese temple courtyard at golden hour',
    badge: 'Selected UJM practices · By appointment',
    summary: 'Explore personal magnetism and subtle-energy practices through selected elements of the UJM framework.',
    points: [
      'Foundations of Javanese magnetic discipline',
      'Breath, stillness and presence practices',
      'Experiential, mentor-guided sessions',
      'Practices explored at your pace and with consent',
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
  {
    id: 'training',
    title: 'UJM Training & Initiation Enquiry',
    image: '/images/workshop.png',
    imageAlt: 'A small group gathered for a guided practice',
    badge: 'Scope confirmed before enrolment',
    summary: 'Enquire about individual learning and initiation in selected energy traditions, subject to programme-specific authorisation.',
    points: [
      'Individual or small-group format, if available',
      'Selected energy awareness and magnetism practices',
      'Initiation only where specifically authorised',
      'No official UJM certification is implied',
    ],
    cta: 'Enquire About Training',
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
    title: 'A system developed by Magis Dodie',
    body: 'Ultimate Javanese Magnetism is an esoteric magnetism system developed by Magis Dodie, inspired by Javanese spiritual traditions. Its energy concepts describe the framework of the practice, not scientifically established human physiology.',
  },
  {
    title: 'The UJM framework',
    body: 'The training describes connecting with an energy source, attracting and absorbing energy, amplifying the connection, then programming and directing it toward an intention. These are spiritual practice concepts.',
  },
  {
    title: 'Selected personal practices',
    body: 'Sessions may explore personal magnetism, energy awareness, chakra and aura concepts, emotional reflection, confidence and selected advanced practices, according to suitability and consent.',
  },
  {
    title: 'A clear and ethical approach',
    body: 'Experiences are subjective and outcomes are not guaranteed. UJM is a spiritual practice, not a substitute for medical, mental-health or other professional care.',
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
    q: 'What is Ultimate Javanese Magnetism?',
    a: 'UJM is an esoteric magnetism system developed by Magis Dodie and inspired by Javanese spiritual traditions. Its energy model describes the practice, not a scientifically established explanation of human physiology.',
  },
  {
    q: 'What training has Sandeep completed?',
    a: 'Sandeep Sharma has completed Master-level training in UJM directly under its founder, Magis Dodie. This describes his training and does not itself imply permission to issue official UJM certification or teach the complete curriculum.',
  },
  {
    q: 'Can I learn or receive initiation in UJM?',
    a: 'You can enquire about selected learning and individual initiation opportunities. Programme scope and authorisation will be explained before enrolment. Official UJM certification, practitioner recognition and teaching permissions require the founder’s express authorisation.',
  },
  {
    q: 'Does UJM replace medical treatment?',
    a: 'No. UJM is an esoteric and spiritual practice. It does not diagnose, prevent, treat or cure medical or mental-health conditions and is not a substitute for professional healthcare.',
  },
  {
    q: 'Are outcomes guaranteed?',
    a: 'No. Experiences are subjective and vary by individual. No outcomes are guaranteed for health, relationships, business, finances or other personal circumstances.',
  },
  {
    q: 'Are practices always voluntary?',
    a: 'Yes. Sessions and training are consent-based. Trance, sleep-induction or influence-related techniques require informed consent and appropriate safeguards; no practice is intended to control another person or override their choices.',
  },
  {
    q: 'What does a Magnetism Healing session feel like?',
    a: 'People may experience sessions differently. Practices are voluntary and explained in advance; you remain in control throughout. No particular sensation or outcome is promised.',
  },
  {
    q: 'What makes The Ultimate Javanese Magnetism unique?',
    a: 'UJM uses a framework of accessing, attracting, absorbing, amplifying, programming and directing subtle energy. This describes the system’s spiritual model, not a scientifically established mechanism.',
  },
  {
    q: 'Is an online session as effective as in-person?',
    a: 'Selected distance practices may be offered where suitable. Experiences are subjective and cannot be guaranteed. In-person sessions are available in Greater Noida by appointment.',
  },
  {
    q: 'Is your approach ethical and fear-free?',
    a: 'Sessions are voluntary and consent-based. UJM is a spiritual practice and does not replace professional medical or mental-health care.',
  },
  {
    q: 'How should I prepare for my first session?',
    a: 'Wear comfortable clothing, stay hydrated, and choose a quiet space if joining online. Arrive with an open mind and a sense of what you would like to feel more of. That is all you need.',
  },
] as const

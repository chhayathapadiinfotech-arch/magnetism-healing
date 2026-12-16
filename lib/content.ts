export const PHONE_DISPLAY = '+91-82877 05632'
export const WHATSAPP_NUMBER = '918287705632'

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About UJM', href: '#shift' },
  { label: 'Individual Sessions', href: '#offerings' },
  { label: 'Advanced Practices', href: '#advanced-practices' },
  { label: 'Learn UJM', href: '#learn-ujm' },
  { label: 'About Sandeep', href: '#guide' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact / Book', href: '#book' },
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
    body: 'Ultimate Javanese Magnetism is an esoteric system developed by Magis Dodie, inspired by Java’s spiritual traditions and associated in the training material with Kanjeng Panembahan Senopati Mataram. It describes a subtle-energy model for spiritual practice, not established human physiology.',
  },
  {
    title: 'Access',
    body: 'Connect with a particular energy source as described within the system’s spiritual framework.',
  },
  {
    title: 'Attract',
    body: 'Draw the selected energy into the practitioner’s energetic framework, according to the UJM model.',
  },
  {
    title: 'Absorb',
    body: 'Receive and integrate the energy through focused spiritual practice.',
  },
  {
    title: 'Amplify',
    body: 'Strengthen the energetic connection through continued practice and attention.',
  },
  {
    title: 'Programme and direct',
    body: 'Work with the energy toward a defined intention or application, with guidance, care and respect for personal choice.',
  },
  {
    title: 'A modem as a teaching analogy',
    body: 'Training material compares developing a connection with different energy sources to an internet connection or modem. This analogy explains the system’s spiritual model; it is not a scientific account of the body.',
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
    q: "What is Ultimate Javanese Magnetism?",
    a: "Ultimate Javanese Magnetism is an esoteric magnetism system developed by Magis Dodie, inspired by Javanese spiritual traditions. It includes practices involving subtle energy, personal magnetism and selected applications of magnetism.",
  },
  {
    q: "Who developed UJM?",
    a: "UJM was developed by Magis Dodie. The training material traces its inspiration to the Javanese esoteric tradition associated with Kanjeng Panembahan Senopati Mataram.",
  },
  {
    q: "What is the practitioner's training level?",
    a: "Sandeep Sharma has completed Master-level training directly under Magis Dodie.",
  },
  {
    q: "Can I experience UJM remotely?",
    a: "Selected distance magnetism practices are included in the UJM curriculum. Remote sessions may be offered where suitable. Experiences are subjective and outcomes are not guaranteed.",
  },
  {
    q: "Can I learn UJM?",
    a: "Sacred Energy Vastu intends to offer authorised individual training and initiation opportunities. The availability and scope of each programme will be explained before enrolment. Official recognition and teaching permissions remain subject to the founder's authorisation.",
  },
  {
    q: "Does UJM replace medical treatment?",
    a: "No. UJM is an esoteric and spiritual practice. It is not a substitute for medical diagnosis, treatment, psychological care or professional healthcare. Please continue any prescribed treatment and consult qualified healthcare professionals for medical concerns.",
  },
  {
    q: "Are results guaranteed?",
    a: "No. Individual experiences vary. No guaranteed outcomes are promised for health, relationships, business, finances or other personal circumstances.",
  },
] as const

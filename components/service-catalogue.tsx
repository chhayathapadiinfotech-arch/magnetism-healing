import Image from 'next/image'

const CATEGORIES = [
  {
    number: '01',
    title: 'Personal Magnetism Enhancement',
    image: '/images/ujm/services/energy-awareness.jpg',
    alt: 'A person surrounded by a symbolic golden energy field',
    description: 'Practices focused on personal magnetism, energy awareness, inner strength and exploring subtle energy within the UJM spiritual framework.',
    points: [
      'Personal magnetism development',
      'Energy sensitivity practices',
      'Magnetic energy strengthening',
      'Inner strength and self-confidence',
      'Personal energy awareness',
    ],
  },
  {
    number: '02',
    title: 'Chakra, Aura & Energy Balancing',
    image: '/images/ujm/services/chakra-practice.jpg',
    alt: 'A meditating figure with a colourful chakra-inspired light illustration',
    description: 'UJM-based spiritual practices that work with chakra, aura and broader energetic concepts.',
    points: [
      'Main chakra activation and balancing concepts',
      'Aura opening and lightening practices',
      'Energy clearing as a spiritual practice',
      'Higher chakra and Earth Gateway concepts',
      'Master Energy initiation practices, where authorised',
    ],
  },
  {
    number: '03',
    title: 'Emotional & Supportive Energy Practices',
    image: '/images/ujm/services/aura-practice.jpg',
    alt: 'A woman meditating in a soft, symbolic golden light',
    description: 'Voluntary magnetism practices for emotional reflection, personal awareness and a sense of grounding.',
    points: [
      'Emotional reflection and balancing practices',
      'Negative-energy removal within the spiritual model',
      'Personal energy awareness and grounding',
      'Supportive energy work',
      'Distance magnetism sessions, when suitable',
    ],
  },
  {
    number: '04',
    title: 'Charisma, Relationships & Abundance Magnetism',
    image: '/images/ujm/services/magnetic-presence.jpg',
    alt: 'A person standing confidently before a warm circular light',
    description: 'Intention-based practices for confidence, presence, communication and personal goals. They support self-reflection and never control another person or promise results.',
    points: [
      'Charisma and magnetic personality',
      'Love and relationship intentions grounded in mutual consent',
      'Personal influence and communication presence',
      'Abundance and prosperity intentions',
      'Business confidence and achievement intentions',
    ],
  },
  {
    number: '05',
    id: 'advanced-practices',
    title: 'Advanced Magnetism & Specialised Practices',
    image: '/images/ujm/services/amulet-practice.jpg',
    alt: 'A spiritual amulet held during a candlelit personal practice',
    description: 'Selected advanced topics described in the UJM training framework. Availability depends on suitability, guidance and programme-specific authorisation.',
    points: [
      'Magnetised water and wind concepts',
      'Specialised energy mantras',
      'Amulet and object magnetism',
      'Magnetic passes and magnetic gazing',
      'Trance or induction practices only with informed consent and safeguards',
    ],
  },
  {
    number: '06',
    title: 'Cosmic, Planetary & Higher Energy Work',
    image: '/images/ujm/services/cosmic-energy.jpg',
    alt: 'A cosmic mandala-inspired illustration above a mountain horizon',
    description: 'Higher-level UJM concepts exploring symbolic relationships between personal and cosmic energy frameworks.',
    points: [
      'Macrocosm and microcosm concepts',
      'Planetary energy connection',
      'Numerology and planetary correlations',
      'Yin and Yang energy concepts',
      'Zero Point Energy, Higher Self and inner-strength concepts',
    ],
  },
] as const

export function ServiceCatalogue() {
  return (
    <section id="practice-areas" className="scroll-mt-16 bg-linen py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">Ultimate Javanese Magnetism</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-balance text-ink sm:text-5xl">
            Explore the <em className="text-leaf">Practice Areas</em>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-ink-muted">
            Six ways to understand the breadth of topics in the UJM training material. These are descriptive themes, not a promise of outcomes or a substitute for professional care.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {CATEGORIES.map((category) => (
            <article id={'id' in category ? category.id : undefined} key={category.number} className="overflow-hidden rounded-3xl border border-sanctuary/10 bg-white shadow-sm">
              <div className="relative h-48 sm:h-56">
                <Image src={category.image} alt={category.alt} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-sanctuary/85 px-3 py-1.5 font-mono text-xs font-semibold tracking-widest text-gold backdrop-blur-sm">
                  {category.number}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-serif text-2xl leading-tight text-ink">{category.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{category.description}</p>
                <ul className="mt-5 space-y-2 border-t border-sanctuary/10 pt-4">
                  {category.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-ink">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-deep" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-relaxed text-ink-muted">
          UJM is an esoteric spiritual practice. Experiences are subjective and outcomes are not guaranteed. All sessions are voluntary and consent-based; initiation and teaching depend on specific authorisation.
        </p>
      </div>
    </section>
  )
}

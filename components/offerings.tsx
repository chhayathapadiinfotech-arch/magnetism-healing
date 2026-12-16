'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Check, Sparkle } from 'lucide-react'
import { useBooking } from '@/components/booking/booking-provider'
import { INTENTIONS, OFFERINGS, type IntentionId } from '@/lib/content'
import { cn } from '@/lib/utils'

const INDIVIDUAL_UJM_SESSIONS = [
  {
    title: 'Personal Magnetism Session',
    description: 'Explore selected UJM practices for personal magnetism, energetic sensitivity and inner strength, shaped around your goals and practitioner assessment.',
  },
  {
    title: 'Chakra & Aura Magnetism Session',
    description: 'A specialised session with UJM practices associated with the main chakras, aura and energetic awareness, intended to support a balanced and centred personal experience.',
  },
  {
    title: 'Emotional Energy Balancing',
    description: 'Selected magnetism practices for emotional reflection, relaxation and personal awareness in a supportive spiritual-wellness session.',
  },
  {
    title: 'Charisma & Magnetic Personality',
    description: 'Explore practices associated with personal presence, confidence, communication and self-expression.',
  },
  {
    title: 'Love & Relationship Magnetism',
    description: 'A personal-development session focused on self-confidence, emotional openness and relationship intentions. The work is centred on your own mindset and respects the choices of every person.',
  },
  {
    title: 'Business & Abundance Magnetism',
    description: 'Explore selected practices associated with abundance intentions, personal confidence, productivity and business goals. This spiritual practice does not promise financial or commercial outcomes.',
  },
  {
    title: 'Energetic Protection & Cleansing',
    description: 'Selected UJM techniques associated with personal energetic protection, cleansing and balancing within the spiritual practice framework.',
  },
  {
    title: 'Distance Magnetism Session',
    description: 'Selected magnetism practices offered remotely when suitable. Experiences are subjective and outcomes cannot be guaranteed.',
  },
  {
    title: 'Magnetised Water & Specialised Mantra Practices',
    description: 'Explore selected UJM techniques involving magnetised water and specialised mantras, as described in the training curriculum.',
  },
  {
    title: 'Advanced Master-Level Session',
    description: 'An advanced session for suitable individuals involving selected higher-level UJM practices, determined by training scope, suitability and consent.',
  },
] as const

export function Offerings() {
  const { openBooking } = useBooking()
  const [intention, setIntention] = useState<IntentionId>('all')
  const recommended = INTENTIONS.find((i) => i.id === intention)?.match

  return (
    <section id="offerings" className="scroll-mt-16 bg-linen py-16 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">UJM Individual Sessions &amp; Training Enquiries</p>
        <h2 className="mt-3 text-center font-serif text-4xl leading-tight text-balance text-ink lg:text-5xl">
          What brings you <em className="text-leaf">here?</em>
        </h2>

        <div role="group" aria-label="Filter by intention" className="mt-7 flex flex-wrap justify-center gap-2">
          {INTENTIONS.map((i) => {
            const active = intention === i.id
            return (
              <button
                key={i.id}
                type="button"
                aria-pressed={active}
                onClick={() => setIntention(i.id)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-semibold transition-all',
                  active
                    ? 'border-sanctuary bg-sanctuary text-on-dark'
                    : 'border-sanctuary/15 bg-card text-ink-muted hover:border-sanctuary/40 hover:text-ink',
                )}
              >
                {i.label}
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid w-full grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
          {OFFERINGS.map((o) => {
            const isRec = recommended === o.id
            const dimmed = recommended && !isRec
            const dark = o.signature
            return (
              <article
                key={o.id}
                className={cn(
                  'relative flex flex-col gap-5 rounded-3xl border p-5 transition-all duration-500',
                  dark ? 'border-gold/60 bg-sanctuary text-on-dark shadow-xl lg:-translate-y-3' : 'border-sanctuary/10 bg-card text-ink',
                  isRec && 'ring-2 ring-leaf ring-offset-4 ring-offset-linen',
                  dimmed && 'opacity-60',
                )}
              >
                <div className="relative">
                  <Image
                    src={o.image}
                    alt={o.imageAlt}
                    width={400}
                    height={160}
                    sizes="(min-width: 1024px) 340px, 100vw"
                    className="h-36 w-full rounded-xl object-cover"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {o.signature && (
                      <span className="rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold tracking-widest text-sanctuary">
                        SIGNATURE UJM OFFERING
                      </span>
                    )}
                    {isRec && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-leaf px-2.5 py-1 text-[10px] font-bold tracking-widest text-on-dark">
                        <Sparkle className="size-3" aria-hidden="true" />
                        RECOMMENDED
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className={cn('text-xs font-semibold', dark ? 'text-gold' : 'text-bronze')}>{o.badge}</span>
                  <h3 className="font-serif text-3xl leading-tight">{o.title}</h3>
                  <p className={cn('leading-relaxed', dark ? 'text-on-dark/75' : 'text-ink-muted')}>{o.summary}</p>
                </div>
                <ul className="flex flex-col gap-2.5">
                  {o.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <Check className={cn('mt-0.5 size-4 shrink-0', dark ? 'text-gold' : 'text-leaf')} aria-hidden="true" />
                      <span className={dark ? 'text-on-dark/85' : 'text-ink'}>{p}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openBooking(o.id)}
                  className={cn(
                    'mt-auto h-11 rounded-lg text-sm font-semibold transition-colors',
                    dark
                      ? 'bg-gold text-sanctuary hover:bg-gold-deep'
                      : 'border border-sanctuary/20 text-ink hover:border-sanctuary hover:bg-sanctuary hover:text-on-dark',
                  )}
                >
                  {o.cta}
                </button>
              </article>
            )
          })}
        </div>

        <div id="individual-ujm-sessions" className="mt-16 w-full scroll-mt-24">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">One-to-one UJM offerings</p>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">Individual UJM Sessions</h3>
            <p className="mt-3 leading-relaxed text-ink-muted">Choose a session to begin an enquiry. The specific practices are discussed with you and depend on suitability, consent and authorisation.</p>
          </div>
          <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {INDIVIDUAL_UJM_SESSIONS.map((session) => (
              <article key={session.title} className="flex flex-col rounded-2xl border border-sanctuary/10 bg-card p-5 text-left shadow-sm">
                <div className="flex items-start gap-3">
                  <Sparkle className="mt-1 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <h4 className="font-serif text-2xl leading-tight text-ink">{session.title}</h4>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{session.description}</p>
                <button
                  type="button"
                  onClick={() => openBooking('javanese', session.title)}
                  className="mt-5 h-10 rounded-lg border border-sanctuary/20 text-sm font-semibold text-ink transition-colors hover:border-sanctuary hover:bg-sanctuary hover:text-on-dark"
                >
                  Enquire about this session
                </button>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

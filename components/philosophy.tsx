'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { useBooking } from '@/components/booking/booking-provider'
import { CHAPTERS } from '@/lib/content'

const PRACTICE_AREAS = [
  ['Personal Magnetism', 'Energy awareness, sensitivity, magnetic presence and inner-strength practices.'],
  ['Chakra & Aura Concepts', 'Selected chakra, aura, energy-balancing and higher-energy practices.'],
  ['Emotional Support', 'Practices for reflection, relaxation and personal energy awareness.'],
  ['Presence & Intentions', 'Confidence, communication presence, relationship and abundance intentions.'],
  ['Advanced Practices', 'Selected mantras, magnetised water, magnetic gazing and object practices, where suitable.'],
  ['Cosmic & Planetary Concepts', 'Macrocosm, microcosm, planetary, Yin and Yang and related UJM concepts.'],
] as const

export function Philosophy() {
  const { openBooking } = useBooking()

  return (
    <section id="philosophy" className="scroll-mt-16 bg-card py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-5 self-start lg:sticky lg:top-24 lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">The Philosophy</p>
          <h2 className="font-serif text-4xl leading-tight text-balance text-ink lg:text-5xl">
            A Structured Practice for <em className="text-leaf">Personal Magnetism</em>
          </h2>
          <figure className="flex flex-col gap-2">
            <Image
              src="/images/philosophy.png"
              alt="A smooth river stone and green leaf on linen in morning light"
              width={300}
              height={270}
              className="h-[270px] w-full max-w-[300px] rounded-2xl border border-sanctuary/10 object-cover shadow-sm"
            />
            <figcaption className="text-xs italic text-bronze">Stillness is where magnetism begins.</figcaption>
          </figure>
          <button
            type="button"
            onClick={() => openBooking('javanese')}
            className="inline-flex items-center gap-2 rounded-lg bg-sanctuary px-5 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-sanctuary-raised"
          >
            Explore UJM Sessions
            <ArrowRight className="size-4 text-gold" aria-hidden="true" />
          </button>
        </div>

        <ol className="flex flex-col gap-10 lg:col-span-7 lg:pt-16">
          {CHAPTERS.map((c, i) => (
            <li key={c.title} className="flex flex-col gap-2 border-l-2 border-gold py-4 pl-6">
              <span className="font-mono text-xs font-semibold tracking-widest text-bronze">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-serif text-3xl leading-tight text-ink">{c.title}</h3>
              <p className="max-w-lg leading-relaxed text-ink-muted">{c.body}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="mx-auto mt-16 max-w-6xl px-5">
        <div className="mb-7 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">Selected UJM practice areas</p>
          <h3 className="mt-2 font-serif text-3xl text-ink">Explore the breadth of the practice</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">These customer-facing themes organise topics described in the training material; they are not official UJM course titles. Specific practices depend on suitability, consent and authorisation.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRACTICE_AREAS.map(([title, description]) => (
            <li key={title} className="rounded-2xl border border-sanctuary/10 bg-white p-5">
              <h4 className="font-serif text-xl text-ink">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

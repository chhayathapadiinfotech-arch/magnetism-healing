'use client'

import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { useBooking } from '@/components/booking/booking-provider'

const LEARNING_TOPICS = [
  'Understanding the principles of Javanese Magnetism',
  'Developing awareness and sensitivity to subtle energy',
  'Learning selected energy connection techniques',
  'Understanding the access, absorption and amplification framework',
  'Exploring selected magnetism applications',
  'Learning appropriate specialised practices and mantras',
  'Individual initiation into an authorised energy tradition, where available',
]

export function LearnUjm() {
  const { openBooking } = useBooking()

  return (
    <section id="learn-ujm" className="scroll-mt-16 overflow-hidden bg-sanctuary py-16 text-on-dark sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Individual training and initiation</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-balance sm:text-5xl">
            Learn Ultimate Javanese <em className="text-gold">Magnetism</em>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-on-dark/80">
            Explore the practice. Develop your sensitivity. Experience the initiation.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-on-dark/75">
            Sacred Energy Vastu offers individual training and initiation opportunities in selected aspects of Ultimate Javanese Magnetism. The approach is informed by Sandeep Sharma's Master-level training received directly from Magis Dodie, the founder of UJM.
          </p>

          <div className="mt-7 rounded-2xl border border-on-dark/10 bg-on-dark/5 p-5 sm:p-6">
            <h3 className="font-serif text-2xl">Depending on the programme and authorisation, learning may include:</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {LEARNING_TOPICS.map((topic) => (
                <li key={topic} className="flex items-start gap-2.5 text-sm leading-relaxed text-on-dark/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-on-dark/10 bg-sanctuary-raised p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Training format</h3>
              <p className="mt-2 text-sm leading-relaxed text-on-dark/75">Individual or small-group sessions, subject to programme availability and authorisation.</p>
            </div>
            <div className="rounded-2xl border border-on-dark/10 bg-sanctuary-raised p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Certification</h3>
              <p className="mt-2 text-sm leading-relaxed text-on-dark/75">Official UJM certification, practitioner recognition and permission to teach must be issued or expressly authorised by the founder.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openBooking('training')}
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-sanctuary transition-colors hover:bg-gold-deep"
          >
            Enquire about UJM training
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        <figure className="relative min-h-[380px] overflow-hidden rounded-[2rem] border border-gold/20 lg:col-span-5 lg:min-h-[620px]">
          <Image
            src="/images/ujm/services/amulet-practice.jpg"
            alt="A spiritual amulet held during a candlelit personal practice"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-sanctuary/90 via-sanctuary/10 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <span className="rounded-full border border-white/25 bg-sanctuary/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-sm">Learn at your pace</span>
            <p className="mt-4 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">A guided path through selected UJM practices</p>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

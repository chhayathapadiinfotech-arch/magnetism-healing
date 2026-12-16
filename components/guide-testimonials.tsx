'use client'

import { useState } from 'react'
import { useBooking } from '@/components/booking/booking-provider'
import Image from 'next/image'
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '@/lib/content'
import { cn } from '@/lib/utils'

export function GuideTestimonials() {
  const { openBooking } = useBooking()
  const [index, setIndex] = useState(0)
  const [bioExpanded, setBioExpanded] = useState(false)
  const t = TESTIMONIALS[index]
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section id="guide" className="scroll-mt-16 bg-card py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 px-5 lg:grid-cols-12">
        <div className="w-full overflow-hidden rounded-3xl bg-sanctuary text-on-dark shadow-xl shadow-sanctuary/10 lg:col-span-5">
          <div className="relative h-72 sm:h-96 lg:h-[22rem]">
            <Image
              src="/images/sandeep-sharma.webp"
              alt="Sandeep Sharma holding magnetic healing rods"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-[center_28%]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sanctuary via-sanctuary/15 to-transparent" />
            <p className="absolute left-6 top-6 rounded-full border border-white/25 bg-sanctuary/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">Your Guide</p>
            <div className="absolute inset-x-6 bottom-5">
              <h2 className="font-serif text-4xl leading-tight sm:text-5xl">Sandeep Sharma</h2>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-on-dark/85">Founder of Sacred Energy Vastu | Master-Level UJM Practitioner</p>
            </div>
          </div>
          <div className="flex flex-col gap-6 p-6 sm:p-7">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Meet your UJM practitioner</p>
              <p className="mt-3 leading-relaxed text-on-dark/80">
                Sandeep Sharma completed Master-level training in Ultimate Javanese Magnetism directly under its founder,
                Magis Dodie. His training encompasses advanced energy-connection practices, magnetism techniques,
                specialised mantras, higher-level initiations and practitioner-initiation methods.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setBioExpanded((expanded) => !expanded)}
                  aria-expanded={bioExpanded}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-on-dark/25 px-4 py-2 text-sm font-semibold text-gold transition-colors hover:bg-on-dark/10"
                >
                  {bioExpanded ? 'Read less' : 'Read more'}
                  <ChevronDown className={cn('size-4 transition-transform', bioExpanded && 'rotate-180')} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openBooking('javanese')}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-sanctuary transition-colors hover:bg-gold-deep"
                >
                  Begin Your UJM Journey
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
              {bioExpanded && (
                <div className="animate-rise-in">
                  <p className="mt-3 leading-relaxed text-on-dark/80">
                    Through Sacred Energy Vastu, he offers individual sessions and enquiries about appropriately authorised
                    training and initiation for people in India exploring personal magnetism, energy awareness, emotional
                    balance, confidence, charisma and spiritual development. His aim is to make the practice accessible while
                    clarifying programme scope and permissions before enrolment.
                  </p>
                  <p className="mt-4 border-l-2 border-gold pl-3 text-sm leading-relaxed text-gold-soft">
                    Training lineage: Direct training under Magis Dodie, founder of Ultimate Javanese Magnetism.
                  </p>
                </div>
              )}
            </div>
          <dl className="mt-auto grid grid-cols-2 divide-x divide-on-dark/15 rounded-2xl border border-on-dark/10 bg-sanctuary-raised py-4">
            <div className="flex flex-col items-center gap-0.5">
              <dt className="sr-only">Workshops</dt>
              <dd className="font-serif text-3xl text-gold">50+</dd>
              <dd className="text-xs text-on-dark/70">Workshops</dd>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <dt className="sr-only">Healers trained</dt>
              <dd className="font-serif text-3xl text-gold">45+</dd>
              <dd className="text-xs text-on-dark/70">Healers Trained</dd>
            </div>
          </dl>
          </div>
        </div>

        <div
          className="flex min-h-[28rem] w-full flex-col justify-between gap-8 rounded-3xl bg-linen p-6 sm:p-8 lg:col-span-7 lg:min-h-[36rem] lg:p-10"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client voices"
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">Client Voices</p>
            <Quote className="size-8 text-gold/40" aria-hidden="true" />
          </div>
          <figure key={index} className="animate-rise-in flex flex-col gap-5" aria-live="polite">
            <div className="flex gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-gold text-gold" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="font-serif text-2xl leading-snug text-pretty text-ink lg:text-3xl">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="flex flex-wrap items-center gap-3">
              <span className="font-semibold text-ink">{t.name}</span>
              <span className="rounded-full bg-leaf/10 px-2.5 py-1 text-xs font-semibold text-leaf">{t.tag}</span>
            </figcaption>
          </figure>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={i === index}
                  className={cn('h-1.5 rounded-full transition-all', i === index ? 'w-6 bg-sanctuary' : 'w-1.5 bg-sanctuary/20')}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex size-10 items-center justify-center rounded-full border border-sanctuary/15 bg-card text-ink transition-colors hover:bg-sanctuary hover:text-on-dark"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex size-10 items-center justify-center rounded-full bg-sanctuary text-on-dark transition-colors hover:bg-sanctuary-raised"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

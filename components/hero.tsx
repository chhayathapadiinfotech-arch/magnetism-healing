'use client'

import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { MagneticRings } from '@/components/magnetic-rings'
import { useBooking } from '@/components/booking/booking-provider'

const TILES = [
  { src: '/images/bio-magnetic.png', alt: 'Hands resting in meditation in soft light', label: 'Bio-Magnetic Realignment' },
  { src: '/images/javanese.png', alt: 'Javanese temple courtyard among tropical greenery', label: 'The Ultimate Javanese Magnetism' },
  { src: '/images/workshop.png', alt: 'Group meditation workshop in a sunlit studio', label: '50+ Workshops • 45+ Healers Trained' },
]

export function Hero() {
  const { openBooking } = useBooking()

  return (
    <section id="top" className="relative overflow-hidden bg-sanctuary pt-14 pb-16 text-on-dark">
      <MagneticRings className="-top-24" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 text-center">
        <p className="animate-rise-in rounded-full border border-gold/30 bg-on-dark/10 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-gold-soft sm:text-[11px]">
          MAGNETISM HEALING • THE ULTIMATE JAVANESE MAGNETISM
        </p>
        <h1
          className="animate-rise-in mx-auto mt-7 max-w-3xl font-serif text-5xl leading-[1.06] text-balance lg:text-6xl"
          style={{ animationDelay: '80ms' }}
        >
          Explore the Practice of <em className="text-gold">Personal Magnetism</em>
        </h1>
        <p
          className="animate-rise-in mx-auto mt-5 max-w-xl leading-relaxed text-pretty text-on-dark/75"
          style={{ animationDelay: '160ms' }}
        >
          Discover Ultimate Javanese Magnetism, an esoteric system developed by Magis Dodie, through selected personal
          sessions and appropriately authorised learning opportunities.
        </p>
        <div className="animate-rise-in mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '240ms' }}>
          <button
            type="button"
            onClick={() => openBooking()}
            className="rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-sanctuary transition-colors hover:bg-gold-deep"
          >
            Explore UJM Sessions
          </button>
          <a
            href="#offerings"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-on-dark/25 bg-on-dark/5 px-6 py-3 text-sm font-semibold text-on-dark backdrop-blur transition-colors hover:bg-on-dark/10"
          >
            Sessions &amp; Training
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="mx-auto mt-12 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          {TILES.map((t, i) => (
            <li
              key={t.label}
              className="animate-rise-in relative overflow-hidden rounded-2xl border border-on-dark/10 bg-sanctuary-raised p-1.5"
              style={{ animationDelay: `${320 + i * 90}ms` }}
            >
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={t.src}
                  alt={t.alt}
                  width={480}
                  height={200}
                  sizes="(min-width: 640px) 300px, 100vw"
                  className="h-32 w-full rounded-2xl object-cover sm:h-36"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sanctuary/95 to-transparent px-3 pt-8 pb-2.5 text-left">
                  <p className="text-xs font-semibold text-on-dark">{t.label}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

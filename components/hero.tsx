'use client'

import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { MagneticRings } from '@/components/magnetic-rings'

const TILES = [
  { src: '/images/ujm/temple-mist.jpg', alt: 'A stone temple in a misty mountain landscape', label: "Inspired by Javanese spiritual traditions" },
  { src: '/images/ujm/batik-garuda.jpg', alt: 'Golden Garuda motifs on traditional Javanese batik', label: 'A distinctive Javanese heritage' },
  { src: '/images/ujm/meditation-sunrise.jpg', alt: 'A person meditating at sunrise among temple stupas', label: 'Personal practice and reflection' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-sanctuary pt-14 pb-16 text-on-dark">
      <MagneticRings className="-top-24" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 text-center">
        <p className="animate-rise-in rounded-full border border-gold/30 bg-on-dark/10 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-gold-soft sm:text-[11px]">
          ULTIMATE JAVANESE MAGNETISM
        </p>
        <h1
          className="animate-rise-in mx-auto mt-7 max-w-3xl font-serif text-5xl leading-[1.06] text-balance lg:text-6xl"
          style={{ animationDelay: '80ms' }}
        >
          Explore the Power of <em className="text-gold">Personal Magnetism</em>
        </h1>
        <p
          className="animate-rise-in mx-auto mt-5 max-w-xl leading-relaxed text-pretty text-on-dark/75"
          style={{ animationDelay: '160ms' }}
        >
          An ancient-inspired system of magnetism, developed by Magis Dodie and rooted in the esoteric traditions of Java, Indonesia.
          Discover a structured approach to personal magnetism, subtle-energy practices, charisma, emotional balance and advanced energy work.
        </p>
        <div className="animate-rise-in mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '240ms' }}>
          <a
            href="#individual-ujm-sessions"
            className="rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-sanctuary transition-colors hover:bg-gold-deep"
          >
            Explore Individual Sessions
          </a>
          <a
            href="#learn-ujm"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-on-dark/25 bg-on-dark/5 px-6 py-3 text-sm font-semibold text-on-dark backdrop-blur transition-colors hover:bg-on-dark/10"
          >
            Discover UJM Training
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 flex flex-col items-center gap-1 text-xs text-on-dark/65 sm:flex-row sm:gap-3">
          <span>Offered in India by Sacred Energy Vastu</span>
          <span className="hidden text-gold sm:inline" aria-hidden="true">|</span>
          <span>Master-level training received directly from Magis Dodie</span>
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

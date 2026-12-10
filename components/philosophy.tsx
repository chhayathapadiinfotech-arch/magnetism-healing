'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { useBooking } from '@/components/booking/booking-provider'
import { CHAPTERS } from '@/lib/content'

export function Philosophy() {
  const { openBooking } = useBooking()

  return (
    <section id="philosophy" className="scroll-mt-16 bg-card py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-5 self-start lg:sticky lg:top-24 lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">The Philosophy</p>
          <h2 className="font-serif text-4xl leading-tight text-balance text-ink lg:text-5xl">
            Ancient Magnetic Wisdom, <em className="text-leaf">Practically Applied</em>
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
            Inquire About Javanese Magnetism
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
    </section>
  )
}

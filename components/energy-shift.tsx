'use client'

import { useState } from 'react'
import { Brain, Feather, Sparkles, ShieldCheck } from 'lucide-react'
import { SHIFT_CARDS } from '@/lib/content'
import { cn } from '@/lib/utils'

const ICONS = [Brain, Feather, Sparkles]

export function EnergyShift() {
  const [after, setAfter] = useState(false)

  return (
    <section id="shift" className="scroll-mt-16 bg-linen py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">The Energy State Shift</p>
        <h2 className="mt-3 max-w-2xl text-center font-serif text-4xl leading-tight text-balance text-ink lg:text-5xl">
          Feel the difference <em className="text-leaf">alignment</em> makes
        </h2>

        <div
          role="tablist"
          aria-label="Energy state"
          className="mt-8 grid w-full max-w-xl grid-cols-2 gap-1 rounded-full border border-sanctuary/10 bg-card p-1 shadow-sm"
        >
          {[
            { value: false, label: 'Before Alignment', sub: 'Scattered Energy' },
            { value: true, label: 'After Magnetism', sub: 'Grounded Flow' },
          ].map((opt) => {
            const active = after === opt.value
            return (
              <button
                key={opt.label}
                role="tab"
                aria-selected={active}
                aria-controls="shift-panel"
                onClick={() => setAfter(opt.value)}
                className={cn(
                  'flex flex-col items-center rounded-full px-3 py-2.5 transition-all duration-300 sm:flex-row sm:justify-center sm:gap-1.5',
                  active ? (opt.value ? 'bg-sanctuary text-on-dark' : 'bg-gold-soft text-ink') : 'text-ink-muted hover:text-ink',
                )}
              >
                <span className="text-sm font-semibold">{opt.label}</span>
                <span className={cn('text-xs', active && opt.value ? 'text-gold' : 'opacity-70')}>
                  <span className="hidden sm:inline">· </span>
                  {opt.sub}
                </span>
              </button>
            )
          })}
        </div>

        <div id="shift-panel" role="tabpanel" aria-live="polite" className="mt-10 grid w-full grid-cols-1 gap-5 md:grid-cols-3">
          {SHIFT_CARDS.map((card, i) => {
            const Icon = ICONS[i]
            return (
              <article
                key={card.title}
                className={cn(
                  'relative flex flex-col gap-4 overflow-hidden rounded-2xl border p-6 transition-all duration-500',
                  after ? 'border-leaf/25 bg-card shadow-md' : 'border-sanctuary/10 bg-card/70',
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'flex size-10 items-center justify-center rounded-xl transition-colors duration-500',
                      after ? 'bg-leaf text-on-dark' : 'bg-gold-soft text-bronze',
                    )}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest transition-colors duration-500',
                      after ? 'bg-leaf/10 text-leaf' : 'bg-bronze/10 text-bronze',
                    )}
                  >
                    {after ? 'Aligned' : 'Scattered'}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-ink">{card.title}</h3>
                <p key={String(after)} className="animate-rise-in leading-relaxed text-ink-muted">
                  {after ? card.after : card.before}
                </p>
                <div className="mt-auto h-1 overflow-hidden rounded-full bg-sanctuary/5">
                  <div
                    className={cn('h-full rounded-full transition-all duration-700', after ? 'w-full bg-leaf' : 'w-1/4 bg-bronze/60')}
                  />
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-8 inline-flex items-center gap-2 text-sm text-ink-muted">
          <ShieldCheck className="size-4 text-leaf" aria-hidden="true" />
          100% non-invasive, ethical, and rooted in grounded awareness.
        </p>
      </div>
    </section>
  )
}

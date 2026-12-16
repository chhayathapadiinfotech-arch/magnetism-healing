'use client'

import { useState } from 'react'
import { CheckCircle2, MessageCircle, Monitor, MapPin } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useBooking } from '@/components/booking/booking-provider'
import { OFFERINGS, PHONE_DISPLAY, whatsappLink, type OfferingId } from '@/lib/content'
import { cn } from '@/lib/utils'

type Mode = 'Online' | 'In-Person'

const fieldClass =
  'h-11 rounded-xl border-sanctuary/15 bg-linen/60 px-3.5 text-[15px] text-ink placeholder:text-ink-muted/70 focus-visible:border-leaf focus-visible:ring-leaf/20'

export function BookingForm({ idPrefix }: { idPrefix: string }) {
  const { offering, setOffering, sessionFocus, setSessionFocus } = useBooking()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [mode, setMode] = useState<Mode>('Online')
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState<null | { name: string; offering: string; sessionFocus: string | null; mode: Mode; phone: string }>(null)

  const offeringTitle = OFFERINGS.find((o) => o.id === offering)?.title ?? ''

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmedName = name.trim()
    const digits = phone.replace(/[^\d]/g, '')
    if (trimmedName.length < 2) return setError('Please enter your name.')
    if (digits.length < 10 || digits.length > 13) return setError('Please enter a valid WhatsApp number.')
    setError(null)
    setSubmitted({ name: trimmedName, offering: offeringTitle, sessionFocus, mode, phone })
    toast.success('Consultation requested', {
      description: `${sessionFocus ?? offeringTitle} · ${mode}. We'll reach out on WhatsApp shortly.`,
    })
  }

  if (submitted) {
    const requestedService = submitted.sessionFocus ?? submitted.offering
    const message = `Hello, I'm ${submitted.name}. I'd like to book: ${requestedService} (${submitted.mode}). My WhatsApp: ${submitted.phone}`
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl bg-linen p-6" role="status">
        <CheckCircle2 className="size-8 text-leaf" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <p className="font-serif text-2xl leading-tight text-ink">Thank you, {submitted.name}.</p>
          <p className="leading-relaxed text-ink-muted">
            Your request for <span className="font-semibold text-ink">{submitted.sessionFocus ?? submitted.offering}</span> ({submitted.mode}) is
            noted. Send it on WhatsApp to lock in your preferred time.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-sanctuary transition-colors hover:bg-gold-deep"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Confirm on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null)
              setName('')
              setPhone('')
              setSessionFocus(null)
            }}
            className="text-sm font-semibold text-ink-muted underline-offset-4 hover:text-ink hover:underline"
          >
            New request
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${idPrefix}-name`} className="text-sm font-semibold text-ink">
          Full name
        </Label>
        <Input
          id={`${idPrefix}-name`}
          name="name"
          autoComplete="name"
          maxLength={80}
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${idPrefix}-phone`} className="text-sm font-semibold text-ink">
          WhatsApp number
        </Label>
        <Input
          id={`${idPrefix}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={18}
          placeholder="+91 98765 43210"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${idPrefix}-offering`} className="text-sm font-semibold text-ink">
          Offering
        </Label>
        <select
          id={`${idPrefix}-offering`}
          value={offering}
          onChange={(e) => {
            setOffering(e.target.value as OfferingId)
            setSessionFocus(null)
          }}
          className={cn(fieldClass, 'w-full border outline-none focus-visible:ring-3')}
        >
          {OFFERINGS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.title}
            </option>
          ))}
        </select>
      </div>
      {sessionFocus && (
        <p className="rounded-xl border border-leaf/20 bg-leaf/5 px-3.5 py-3 text-sm leading-relaxed text-ink">
          Session enquiry: <span className="font-semibold">{sessionFocus}</span>
        </p>
      )}
      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 text-sm font-semibold text-ink">Session format</legend>
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-linen p-1" role="radiogroup">
          {(['Online', 'In-Person'] as const).map((m) => {
            const Icon = m === 'Online' ? Monitor : MapPin
            const active = mode === m
            return (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setMode(m)}
                className={cn(
                  'flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all',
                  active ? 'bg-sanctuary text-on-dark shadow-sm' : 'text-ink-muted hover:text-ink',
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {m}
              </button>
            )
          })}
        </div>
      </fieldset>
      {error && (
        <p className="text-sm font-medium text-destructive" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="h-12 rounded-xl bg-gold text-[15px] font-semibold text-sanctuary transition-colors hover:bg-gold-deep focus-visible:ring-3 focus-visible:ring-gold/40 focus-visible:outline-none"
      >
        Request Consultation
      </button>
      <a
        href={whatsappLink(`Hello, I would like to know more about ${sessionFocus ?? offeringTitle}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-leaf"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        Or chat on WhatsApp ({PHONE_DISPLAY})
      </a>
    </form>
  )
}

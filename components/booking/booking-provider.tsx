'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { Toaster } from 'sonner'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { BookingForm } from '@/components/booking/booking-form'
import type { OfferingId } from '@/lib/content'

type BookingContextValue = {
  offering: OfferingId
  setOffering: (id: OfferingId) => void
  sessionFocus: string | null
  setSessionFocus: (session: string | null) => void
  openBooking: (id?: OfferingId, session?: string) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [offering, setOffering] = useState<OfferingId>('healing')
  const [sessionFocus, setSessionFocus] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  const openBooking = useCallback((id?: OfferingId, session?: string) => {
    if (id) setOffering(id)
    setSessionFocus(session ?? null)
    setOpen(true)
  }, [])

  const value = useMemo(() => ({ offering, setOffering, sessionFocus, setSessionFocus, openBooking }), [offering, sessionFocus, openBooking])

  return (
    <BookingContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl bg-card p-6 sm:max-w-md sm:p-7">
          <DialogHeader className="gap-1.5 text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">Quick Booking</p>
            <DialogTitle className="font-serif text-3xl font-normal leading-tight text-ink">
              Reserve your <em className="text-leaf">session</em>
            </DialogTitle>
            <DialogDescription className="leading-relaxed text-ink-muted">
              Share a few details and we&apos;ll confirm a time with you on WhatsApp.
            </DialogDescription>
          </DialogHeader>
          <BookingForm idPrefix="dialog" />
        </DialogContent>
      </Dialog>
      <Toaster position="bottom-center" richColors closeButton />
    </BookingContext.Provider>
  )
}

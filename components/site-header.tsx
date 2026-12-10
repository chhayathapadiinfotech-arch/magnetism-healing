'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, MessageCircle } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useBooking } from '@/components/booking/booking-provider'
import { NAV_LINKS, PHONE_DISPLAY, whatsappLink } from '@/lib/content'

export function SiteHeader() {
  const { openBooking } = useBooking()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-on-dark/10 bg-sanctuary/85 text-on-dark backdrop-blur-lg">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-3">
          <a href="#top" aria-label="Back to top" className="rounded-full focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none">
            <Image src="/images/emblem.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" priority />
          </a>
          <span className="hidden h-5 w-px bg-gold/50 sm:block" aria-hidden="true" />
          <span className="hidden items-center gap-1.5 rounded-full border border-on-dark/10 bg-on-dark/5 px-2.5 py-1 text-[11px] font-medium text-on-dark/80 sm:inline-flex">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-gold" />
            </span>
            Accepting 1-on-1 Sessions
          </span>
        </div>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative py-1 text-sm font-medium text-on-dark/75 transition-colors hover:text-on-dark"
                >
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-sm font-medium text-on-dark/75 transition-colors hover:text-gold xl:inline-flex"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <button
            type="button"
            onClick={() => openBooking()}
            className="rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-sanctuary transition-colors hover:bg-gold-deep"
          >
            Book Session
          </button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-on-dark/15 text-on-dark lg:hidden"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="border-on-dark/10 bg-sanctuary p-6 text-on-dark">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Image src="/images/emblem.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
              <nav aria-label="Mobile" className="mt-4">
                <ul className="flex flex-col gap-1">
                  {NAV_LINKS.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={() => setMenuOpen(false)}
                        className="block border-b border-on-dark/10 py-3 font-serif text-2xl text-on-dark"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 text-sm text-on-dark/75"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

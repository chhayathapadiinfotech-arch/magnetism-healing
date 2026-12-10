import Image from 'next/image'
import { MapPin, MessageCircle } from 'lucide-react'
import { NAV_LINKS, PHONE_DISPLAY, whatsappLink } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="bg-sanctuary py-10 text-on-dark">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3">
            <Image src="/images/emblem.png" alt="" width={32} height={32} className="h-8 w-8 object-contain" />
            <p className="max-w-56 text-sm leading-relaxed text-on-dark/75">
              Holistic Magnetism Healing & Conscious Energy Alignment
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-on-dark/75 transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-1.5 text-sm text-on-dark/75 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden="true" />
              Greater Noida, U.P., India
            </span>
          </div>
        </div>
        <p className="border-t border-on-dark/10 pt-6 text-xs text-on-dark/50">© 2026 All Rights Reserved.</p>
      </div>
    </footer>
  )
}

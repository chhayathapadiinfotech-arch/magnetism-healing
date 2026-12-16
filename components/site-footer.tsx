import { MapPin, MessageCircle } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { NAV_LINKS, PHONE_DISPLAY, whatsappLink } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="bg-sanctuary py-12 text-on-dark">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 border-b border-on-dark/10 pb-9 md:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-4 lg:col-span-4">
            <a href="#top" aria-label="Sacred Energy Vastu, back to home">
              <BrandLogo className="h-16 px-2 py-1" />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-on-dark/65">
              A specialised spiritual practice and selected UJM sessions, training and initiation enquiries.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-5">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3 lg:grid-cols-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-on-dark/75 transition-colors hover:text-gold">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-3 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Contact</h2>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-on-dark/75 transition-colors hover:text-gold"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <p className="inline-flex items-center gap-2 text-sm text-on-dark/65">
              <MapPin className="size-4" aria-hidden="true" />
              Greater Noida, U.P., India
            </p>
            <a href="#book" className="mt-1 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-sanctuary transition-colors hover:bg-gold-deep">
              Contact / Book
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs leading-relaxed text-on-dark/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Sacred Energy Vastu. All rights reserved.</p>
          <p>UJM is a spiritual practice; experiences vary and outcomes are not guaranteed.</p>
        </div>
      </div>
    </footer>
  )
}

import { MessageCircle } from 'lucide-react'
import { PHONE_DISPLAY, whatsappLink } from '@/lib/content'

export function WhatsappFloat() {
  return (
    <a
      href={whatsappLink('Hello, I would like to know more about Magnetism Healing.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp at ${PHONE_DISPLAY}`}
      className="fixed right-5 bottom-5 z-30 flex items-center gap-2 rounded-full border-2 border-gold/70 bg-leaf p-3.5 text-on-dark shadow-lg transition-all hover:-translate-y-0.5 hover:bg-sanctuary hover:shadow-xl focus-visible:ring-3 focus-visible:ring-gold/50 focus-visible:outline-none sm:right-6 sm:bottom-6 sm:py-3 sm:pr-5 sm:pl-4"
    >
      <MessageCircle className="size-6 sm:size-5" aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">Chat on WhatsApp</span>
    </a>
  )
}

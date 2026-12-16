import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { BookingForm } from '@/components/booking/booking-form'
import { FAQS } from '@/lib/content'

export function FaqBooking() {
  return (
    <section id="faq" className="scroll-mt-16 bg-linen py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">FAQ</p>
          <h2 className="font-serif text-4xl leading-tight text-balance text-ink lg:text-5xl">
            Questions, <em className="text-leaf">Answered Clearly</em>
          </h2>
          <Accordion className="border-t border-sanctuary/10">
            {FAQS.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-sanctuary/10">
                <AccordionTrigger className="py-5 text-base font-semibold text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-ink-muted">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <aside className="rounded-2xl border border-sanctuary/10 bg-card p-5 text-sm leading-relaxed text-ink-muted">
            <h3 className="font-semibold text-ink">Important Disclaimer</h3>
            <p className="mt-2">Ultimate Javanese Magnetism is presented as an esoteric and spiritual practice. References to energy, chakras, aura, magnetism, planetary energies and related concepts describe the practice framework; they are not claims of scientifically established mechanisms or medical efficacy.</p>
            <p className="mt-2">All sessions and training are voluntary and consent-based. No practice is intended to control another person or override their free will. Sleep-induction, magnetic-trance and influence-related techniques must only be undertaken with informed consent and appropriate safeguards.</p>
            <p className="mt-2">UJM sessions do not diagnose, prevent, treat or cure medical or mental-health conditions and must not replace professional healthcare. Please continue prescribed treatment and consult qualified healthcare professionals for medical concerns.</p>
            <p className="mt-2">Official UJM branding, training materials, certification and teaching permissions are subject to the founder&apos;s authorisation.</p>
          </aside>
        </div>
        <div className="lg:col-span-6">
          <div id="book" className="flex flex-col gap-6 rounded-3xl border border-sanctuary/10 bg-card p-7 shadow-sm lg:sticky lg:top-24">
            <div className="flex flex-col gap-2">
              <h2 className="font-serif text-3xl leading-tight text-ink">Schedule Your Magnetism Session</h2>
              <p className="leading-relaxed text-ink-muted">
                Choose an offering and format — we&apos;ll confirm a time that suits you.
              </p>
            </div>
            <BookingForm idPrefix="inline" />
          </div>
        </div>
      </div>
    </section>
  )
}

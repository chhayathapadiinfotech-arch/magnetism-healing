import { BookingProvider } from '@/components/booking/booking-provider'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { EnergyShift } from '@/components/energy-shift'
import { Philosophy } from '@/components/philosophy'
import { Offerings } from '@/components/offerings'
import { ServiceCatalogue } from '@/components/service-catalogue'
import { LearnUjm } from '@/components/learn-ujm'
import { GuideTestimonials } from '@/components/guide-testimonials'
import { FaqBooking } from '@/components/faq-booking'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'

export default function Page() {
  return (
    <BookingProvider>
      <SiteHeader />
      <main>
        <Hero />
        <EnergyShift />
        <Philosophy />
        <ServiceCatalogue />
        <LearnUjm />
        <Offerings />
        <GuideTestimonials />
        <FaqBooking />
      </main>
      <SiteFooter />
      <WhatsappFloat />
    </BookingProvider>
  )
}

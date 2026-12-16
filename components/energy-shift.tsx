import Image from 'next/image'

export function EnergyShift() {
  return (
    <section id="shift" className="scroll-mt-16 overflow-hidden bg-linen py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-bronze">Ultimate Javanese Magnetism</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-balance text-ink sm:text-5xl lg:text-6xl">
            The Ultimate Javanese <em className="text-leaf">Magnetism</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            An esoteric magnetism system developed by Magis Dodie, inspired by Javanese spiritual traditions. Sandeep Sharma completed Master-level training directly under the founder.
          </p>
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          <article className="overflow-hidden rounded-[2rem] border border-sanctuary/10 bg-white p-3 shadow-xl shadow-sanctuary/10 lg:col-span-8">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-sanctuary">
              <video
                className="aspect-video w-full object-cover"
                controls
                playsInline
                preload="metadata"
                aria-label="Introduction to The Ultimate Javanese Magnetism"
              >
                <source src="/videos/javanese-magnetism.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-2 pt-5 sm:px-5 sm:pb-3">
              <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">Introduction to the practice</p>
                <h3 className="mt-1 font-serif text-2xl text-ink">Explore UJM</h3>
              </div>
              <span className="rounded-full bg-gold-soft px-4 py-2 text-xs font-semibold text-ink">The Ultimate Javanese Magnetism</span>
            </div>
          </article>

          <article className="group relative min-h-[420px] overflow-hidden rounded-[2rem] bg-sanctuary shadow-xl shadow-sanctuary/15 lg:col-span-4">
            <Image
              src="/images/sandeep-award.webp"
              alt="Sandeep Sharma receiving his Magnetism Healing certificate"
              fill
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sanctuary via-sanctuary/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-on-dark sm:p-7">
              <span className="inline-flex rounded-full border border-white/25 bg-sanctuary/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">Sandeep Sharma</span>
              <h3 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">A journey of learning</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-on-dark/80">Master-level training completed directly under UJM founder Magis Dodie.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

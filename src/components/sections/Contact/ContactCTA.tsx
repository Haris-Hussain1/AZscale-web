import { FadeIn } from "@/components/animations/FadeIn";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-[var(--az-navy)] py-24 sm:py-28 lg:py-32">
      {/* Background detail */}
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[var(--az-yellow)]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="absolute -right-40 top-[-20%] h-[420px] w-[420px] rounded-full bg-[var(--az-blue)]/10 blur-3xl"
      />

      <div className="az-container relative">
        {/* Eyebrow */}
        <FadeIn>
          <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--az-yellow)]">
            LET&apos;S BUILD SOMETHING
          </p>
        </FadeIn>

        {/* Heading */}
        <FadeIn delay={0.08}>
          <h2 className="mt-6 text-5xl font-bold tracking-[-0.055em] text-white sm:text-6xl md:text-7xl lg:text-[6.5rem] lg:leading-[0.9]">
            Ready to
            <span className="block text-[var(--az-yellow)]">
              scale?
            </span>
          </h2>
        </FadeIn>

        {/* Description */}
        <FadeIn delay={0.16}>
          <p className="mt-8 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            Tell us about your business, your goals, and what you
            want to achieve. We&apos;ll help turn the idea into
            creative, campaigns, and growth.
          </p>
        </FadeIn>

        {/* CTAs */}
        <FadeIn delay={0.24}>
          <div className="mt-10 flex flex-wrap gap-4">
            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/923321953849"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[var(--az-yellow)] px-6 py-3.5 text-sm font-bold text-[var(--az-navy)] shadow-[0_8px_24px_rgba(245,184,0,0.18)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(245,184,0,0.32)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--az-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--az-navy)]"
            >
              <span>Start a Conversation</span>

              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
              >
                ↗
              </span>
            </a>

            {/* Phone CTA */}
            <a
              href="tel:+923321953849"
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-white/45 bg-white/10 px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/80 hover:bg-white/15 hover:shadow-[0_14px_35px_rgba(0,0,0,0.20)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--az-navy)]"
            >
              <span>+92 332 1953849</span>

              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
              >
                ↗
              </span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
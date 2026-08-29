import { FadeIn } from "@/components/animations/FadeIn";

export function ServicesHeader() {
  return (
    <div className="max-w-3xl">
      <FadeIn>
        <p className="az-eyebrow">
          What We Do
        </p>
      </FadeIn>

      <FadeIn delay={0.08}>
        <h2 className="az-heading-lg mt-5 text-[var(--az-navy)]">
          Creative that gets attention.
          <span className="block text-[var(--az-blue)]">
            Marketing that drives growth.
          </span>
        </h2>
      </FadeIn>

      <FadeIn delay={0.16}>
        <p className="az-body-lg mt-7 max-w-2xl">
          From AI-powered advertising creative to performance marketing
          and SEO, we combine creativity, technology, and strategy to help
          businesses grow in a digital-first world.
        </p>
      </FadeIn>
    </div>
  );
}
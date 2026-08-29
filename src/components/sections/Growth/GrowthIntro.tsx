import { FadeIn } from "@/components/animations/FadeIn";

export function GrowthIntro() {
  return (
    <div className="max-w-4xl">
      <FadeIn>
        <p className="az-eyebrow">
          Why AZ SCALE
        </p>
      </FadeIn>

      <FadeIn delay={0.08}>
        <h2 className="az-heading-lg mt-5 text-[var(--az-navy)]">
          Attention is the beginning.
          <span className="block text-[var(--az-blue)]">
            Growth is the goal.
          </span>
        </h2>
      </FadeIn>

      <FadeIn delay={0.16}>
        <p className="az-body-lg mt-7 max-w-2xl">
          Great advertising doesn't stop at getting noticed. We combine
          creative production, paid advertising, and organic visibility
          to help turn attention into meaningful business growth.
        </p>
      </FadeIn>
    </div>
  );
}
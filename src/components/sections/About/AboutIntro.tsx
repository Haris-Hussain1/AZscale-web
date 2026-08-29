import { FadeIn } from "@/components/animations/FadeIn";

export function AboutIntro() {
  return (
    <div>
      <FadeIn>
        <p className="az-eyebrow">
          About AZ SCALE
        </p>
      </FadeIn>

      <FadeIn delay={0.08}>
        <h2 className="az-heading-xl mt-6 max-w-6xl text-[var(--az-navy)]">
          We build brands for the
          <span className="text-[var(--az-blue)]">
            {" "}attention economy.
          </span>
        </h2>
      </FadeIn>
    </div>
  );
}
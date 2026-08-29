import { FadeIn } from "@/components/animations/FadeIn";

export function ProcessHeader() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
      <div>
        <FadeIn>
          <p className="az-eyebrow">
            Our Process
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <h2 className="az-heading-lg mt-5 text-[var(--az-navy)]">
            From idea
            <span className="text-[var(--az-blue)]"> to impact.</span>
          </h2>
        </FadeIn>
      </div>

      <FadeIn delay={0.16}>
        <p className="az-body-lg max-w-xl lg:ml-auto">
          We combine creative thinking, AI technology, paid advertising,
          and search strategy into a focused process designed around
          your business goals.
        </p>
      </FadeIn>
    </div>
  );
}
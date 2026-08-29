import { GrowthIntro } from "./GrowthIntro";
import { GrowthStep } from "./GrowthStep";

const growthSteps = [
  {
    number: "01",
    title: "Attention",
    description:
      "We create scroll-stopping AI video ads, virtual model campaigns, and creative concepts designed to make your brand impossible to ignore.",
    accent: "blue" as const,
  },
  {
    number: "02",
    title: "Trust",
    description:
      "Strong creative gives your business a recognizable presence. We combine compelling visuals with clear messaging that helps audiences understand and trust your brand.",
    accent: "yellow" as const,
  },
  {
    number: "03",
    title: "Growth",
    description:
      "We connect creative with Meta advertising and SEO to reach the right people, generate demand, and create opportunities for measurable business growth.",
    accent: "blue" as const,
  },
];

export function Growth() {
  return (
    <section
      className="az-section relative overflow-hidden bg-[var(--background-blue)]"
      aria-labelledby="growth-heading"
    >
      {/* Background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-15%] top-1/2 h-[700px] w-[700px] -translate-y-1/2 rounded-full bg-[var(--az-blue)]/[0.045] blur-3xl"
      />

      <div className="az-container relative">
        <GrowthIntro />

        <div className="mt-16 lg:mt-24">
          {growthSteps.map((step) => (
            <GrowthStep
              key={step.number}
              {...step}
            />
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-16 border-t border-[var(--border-blue)] pt-8 lg:mt-20 lg:flex lg:items-center lg:justify-between">
          <p className="max-w-xl text-sm font-medium leading-7 text-[var(--text-secondary)]">
            Creative gets you noticed. Strategy gives that attention
            direction.
          </p>

          <span className="mt-5 inline-flex items-center gap-3 text-xs font-bold tracking-[0.12em] text-[var(--az-navy)] lg:mt-0">
            AI + ADS + SEO

            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--az-yellow)]"
            />
          </span>
        </div>
      </div>
    </section>
  );
}
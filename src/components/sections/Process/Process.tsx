import { ProcessHeader } from "./ProcessHeader";
import { ProcessStep } from "./ProcessStep";

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We start by understanding your business, audience, offer, competitive landscape, and growth objectives.",
    items: [
      "Business goals",
      "Target audience",
      "Offer & positioning",
    ],
  },
  {
    number: "02",
    title: "Create",
    description:
      "We turn strategy into creative assets using AI-powered production, visual storytelling, and advertising concepts.",
    items: [
      "AI video concepts",
      "Ad creative",
      "Virtual models",
    ],
  },
  {
    number: "03",
    title: "Amplify",
    description:
      "We put the creative in front of the right people through structured Meta advertising campaigns and targeted distribution.",
    items: [
      "Meta Ads",
      "Audience targeting",
      "Campaign testing",
    ],
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "We learn from performance and continuously improve creative, campaigns, and organic visibility to support sustainable growth.",
    items: [
      "Performance analysis",
      "Creative testing",
      "SEO optimization",
    ],
  },
] as const;

export function Process() {
  return (
    <section
      id="process"
      className="az-section relative overflow-hidden bg-white"
      aria-labelledby="process-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[500px] w-[500px] -translate-x-1/2 translate-y-1/3 rounded-full bg-[var(--az-yellow)]/[0.04] blur-3xl"
      />

      <div className="az-container relative">
        <ProcessHeader />

        <div className="relative mt-16 grid gap-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-8">
          {processSteps.map((step, index) => (
            <ProcessStep
              key={step.number}
              {...step}
              isLast={index === processSteps.length - 1}
            />
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-16 border-t border-[var(--border-light)] pt-7 lg:mt-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-bold tracking-[0.12em] text-[var(--text-muted)]">
              STRATEGY → CREATIVE → DISTRIBUTION → GROWTH
            </p>

            <span className="text-xs font-semibold text-[var(--az-blue)]">
              Built around your business.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
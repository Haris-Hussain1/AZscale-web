import { FadeIn } from "@/components/animations/FadeIn";

const capabilities = [
  {
    number: "01",
    title: "AI Creative",
    description:
      "AI-powered video ads, visual concepts, and virtual model campaigns created to help businesses stand out in crowded digital spaces.",
  },
  {
    number: "02",
    title: "Meta Advertising",
    description:
      "Strategic paid campaigns designed to put your offer in front of relevant audiences and turn attention into measurable opportunities.",
  },
  {
    number: "03",
    title: "SEO & Visibility",
    description:
      "Search-focused strategies that help businesses become easier to discover and build sustainable organic visibility over time.",
  },
] as const;

export function AboutCapabilities() {
  return (
    <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <FadeIn>
        <div className="lg:sticky lg:top-32">
          <p className="max-w-md text-lg font-semibold leading-8 tracking-[-0.02em] text-[var(--az-navy)] sm:text-xl">
            AZ SCALE DIGITAL AI STUDIO combines creative production,
            advertising, and growth strategy under one roof.
          </p>

          <p className="mt-6 max-w-md text-sm leading-7 text-[var(--text-secondary)]">
            Our approach is simple: create better creative, distribute it
            intelligently, and continuously improve based on what actually
            moves the business forward.
          </p>
        </div>
      </FadeIn>

      <div className="border-t border-[var(--border-light)]">
        {capabilities.map((capability, index) => (
          <FadeIn
            key={capability.number}
            delay={index * 0.08}
          >
            <article className="grid gap-5 border-b border-[var(--border-light)] py-8 sm:grid-cols-[70px_1fr] sm:py-10">
              <span className="text-xs font-bold tracking-[0.12em] text-[var(--az-blue)]">
                {capability.number}
              </span>

              <div>
                <h3 className="text-2xl font-bold tracking-[-0.035em] text-[var(--az-navy)] sm:text-3xl">
                  {capability.title}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
                  {capability.description}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
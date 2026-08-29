import { FadeIn } from "@/components/animations/FadeIn";

export function CreativeIntro() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
      <div>
        <FadeIn>
          <p className="az-eyebrow">
            Creative Studio
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <h2 className="az-heading-lg mt-5 max-w-4xl text-[var(--az-navy)]">
            Creative that
            <span className="block text-[var(--az-blue)]">
              stops the scroll.
            </span>
          </h2>
        </FadeIn>
      </div>

      <FadeIn delay={0.16}>
        <p className="az-body-lg max-w-xl lg:ml-auto">
          We turn products, ideas, and campaigns into high-impact
          visual content designed for modern advertising. From
          AI-powered video ads to virtual model campaigns, we create
          content built to capture attention.
        </p>
      </FadeIn>
    </div>
  );
}
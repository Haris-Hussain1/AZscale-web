import { CreativeIntro } from "./CreativeIntro";
import { CreativeVideo } from "./CreativeVideo";

export function CreativeShowcase() {
  return (
    <section
      id="work"
      className="az-section relative overflow-hidden bg-white"
      aria-labelledby="creative-heading"
    >
      {/* Background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--az-blue)]/[0.025] blur-3xl"
      />

      <div className="az-container relative">
        <CreativeIntro />

        <CreativeVideo />
      </div>
    </section>
  );
}
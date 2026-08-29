import { AboutCapabilities } from "./AboutCapabilities";
import { AboutIntro } from "./AboutIntro";

export function About() {
  return (
    <section
      id="about"
      className="az-section relative overflow-hidden bg-[var(--background-soft)]"
      aria-labelledby="about-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/3 rounded-full bg-[var(--az-yellow)]/[0.035] blur-3xl"
      />

      <div className="az-container relative">
        <AboutIntro />

        <AboutCapabilities />
      </div>
    </section>
  );
}
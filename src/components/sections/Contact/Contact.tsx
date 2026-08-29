import { ContactCTA } from "./ContactCTA";
import { ContactLinks } from "./ContactLinks";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--az-navy)] py-24 sm:py-32 lg:py-40"
      aria-labelledby="contact-heading"
    >
      {/* Large background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--az-blue)]/[0.18] blur-3xl"
      />

      {/* Yellow accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[400px] translate-x-1/3 translate-y-1/3 rounded-full bg-[var(--az-yellow)]/[0.08] blur-3xl"
      />

      <div className="az-container relative">
        <ContactCTA />

        <ContactLinks />
      </div>
    </section>
  );
}
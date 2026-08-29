import { services } from "@/data/services";

import { ServicesHeader } from "./ServicesHeader";
import { ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <section
      id="services"
      className="az-section relative overflow-hidden bg-[var(--background-soft)]"
      aria-labelledby="services-heading"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/3 rounded-full bg-[var(--az-blue)]/[0.04] blur-3xl"
      />

      <div className="az-container relative">
        <ServicesHeader />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:mt-20">
          {services.map((service, index) => (
            <ServiceCard
              key={service.number}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
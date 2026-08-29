"use client";

import Link from "next/link";
import { motion } from "motion/react";

import type { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({
  service,
  index,
}: ServiceCardProps) {
  return (
    <Link
      href={service.href}
      className="block cursor-pointer"
      aria-label={`Explore ${service.title}`}
    >
      <motion.article
        initial={{
          opacity: 0,
          y: 35,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 0.7,
          delay: index * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{
          y: -8,
        }}
        className="group relative flex min-h-[430px] flex-col overflow-hidden rounded-[28px] border border-[var(--border-light)] bg-white p-7 shadow-[0_10px_40px_rgba(0,27,68,0.04)] transition-shadow duration-500 hover:shadow-[0_25px_70px_rgba(0,27,68,0.10)] sm:p-8 lg:p-9"
      >
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[var(--az-blue)]/[0.04] blur-3xl transition-all duration-500 group-hover:bg-[var(--az-blue)]/[0.08]"
        />

        {/* Number + arrow */}
        <div className="relative flex items-center justify-between">
          <span className="text-sm font-bold tracking-[0.12em] text-[var(--az-blue)]">
            {service.number}
          </span>

          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-blue)] text-[var(--az-navy)] transition-all duration-300 group-hover:border-[var(--az-blue)] group-hover:bg-[var(--az-blue)] group-hover:text-white"
          >
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </span>
        </div>

        {/* Content */}
        <div className="relative mt-auto">
          <h3 className="max-w-sm text-2xl font-bold tracking-[-0.035em] text-[var(--az-navy)] sm:text-3xl">
            {service.title}
          </h3>

          <p className="mt-3 text-sm font-medium text-[var(--az-blue)]">
            {service.shortDescription}
          </p>

          <p className="mt-5 max-w-md text-sm leading-7 text-[var(--text-secondary)]">
            {service.description}
          </p>

          {/* Features */}
          <ul className="mt-6 space-y-2.5">
            {service.features.slice(0, 4).map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2.5 text-xs font-medium text-[var(--text-secondary)]"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--az-yellow)]"
                />

                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--az-blue)] transition-all duration-500 group-hover:w-full"
        />
      </motion.article>
    </Link>
  );
}
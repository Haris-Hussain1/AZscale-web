"use client";

import { motion } from "motion/react";

interface GrowthStepProps {
  number: string;
  title: string;
  description: string;
  accent?: "blue" | "yellow";
}

export function GrowthStep({
  number,
  title,
  description,
  accent = "blue",
}: GrowthStepProps) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.25,
      }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative border-t border-[var(--border-blue)] py-8 sm:py-10 lg:py-12"
    >
      <div className="grid gap-6 sm:grid-cols-[90px_1fr] lg:grid-cols-[120px_1fr_1fr] lg:items-start lg:gap-10">
        {/* Number */}
        <span
          className={`text-sm font-bold tracking-[0.12em] ${
            accent === "yellow"
              ? "text-[var(--az-yellow)]"
              : "text-[var(--az-blue)]"
          }`}
        >
          {number}
        </span>

        {/* Title */}
        <h3 className="text-3xl font-bold tracking-[-0.04em] text-[var(--az-navy)] sm:text-4xl lg:text-5xl">
          {title}
        </h3>

        {/* Description */}
        <p className="max-w-md text-sm leading-7 text-[var(--text-secondary)] lg:pt-2">
          {description}
        </p>
      </div>

      {/* Hover accent */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        className={`absolute bottom-0 left-0 h-0.5 w-full origin-left ${
          accent === "yellow"
            ? "bg-[var(--az-yellow)]"
            : "bg-[var(--az-blue)]"
        }`}
      />
    </motion.article>
  );
}
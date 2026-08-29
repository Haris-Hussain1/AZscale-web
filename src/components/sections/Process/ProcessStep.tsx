"use client";

import { motion } from "motion/react";

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  items: readonly string[];
  isLast?: boolean;
}

export function ProcessStep({
  number,
  title,
  description,
  items,
  isLast = false,
}: ProcessStepProps) {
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
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative"
    >
      {/* Desktop connector */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-[calc(100%+0px)] top-7 hidden h-px w-full bg-[var(--border-blue)] lg:block"
        />
      )}

      {/* Number */}
      <div className="relative z-10 flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--border-blue)] bg-white text-xs font-bold tracking-[0.1em] text-[var(--az-blue)]">
          {number}
        </span>

        <span className="h-px flex-1 bg-[var(--border-light)] lg:hidden" />
      </div>

      {/* Content */}
      <div className="mt-7 lg:mt-8">
        <h3 className="text-2xl font-bold tracking-[-0.035em] text-[var(--az-navy)] sm:text-3xl">
          {title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
          {description}
        </p>

        <ul className="mt-6 space-y-2.5">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-xs font-semibold text-[var(--az-navy)]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--az-yellow)]"
              />

              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
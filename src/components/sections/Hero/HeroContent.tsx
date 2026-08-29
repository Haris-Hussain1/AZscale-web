"use client";

import { motion } from "motion/react";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

const headlineLines = ["WE CREATE", "ADS THAT", "SCALE."];

const services = [
  "AI VIDEO ADS",
  "VIRTUAL MODELS",
  "META ADS",
  "SEO",
];

export function HeroContent() {
  return (
    <div className="relative z-10 max-w-3xl">
      {/* =========================================================
          EYEBROW
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mb-7 flex items-center gap-3"
      >
        <span
          aria-hidden="true"
          className="relative flex h-2 w-2"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--az-yellow)] opacity-60" />

          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--az-yellow)] shadow-[0_0_12px_rgba(245,184,0,0.55)]" />
        </span>

        <span className="text-[9px] font-extrabold tracking-[0.2em] text-[var(--az-blue)] sm:text-[10px]">
          AI-POWERED DIGITAL MARKETING
        </span>

        <span className="hidden h-px w-10 bg-[var(--border-blue)] sm:block" />
      </motion.div>

      {/* =========================================================
          HEADLINE
      ========================================================= */}

      <h1
        className="az-heading-xl max-w-4xl text-[var(--az-navy)]"
        aria-label="We create ads that scale"
      >
        {headlineLines.map((line, index) => {
          const isFinalLine = index === headlineLines.length - 1;

          return (
            <span
              key={line}
              className="block overflow-hidden"
            >
              <motion.span
                initial={{
                  y: "115%",
                  opacity: 0,
                  rotateX: 12,
                }}
                animate={{
                  y: "0%",
                  opacity: 1,
                  rotateX: 0,
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.28 + index * 0.11,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`block origin-bottom ${
                  isFinalLine
                    ? "text-[var(--az-blue)]"
                    : ""
                }`}
              >
                {line}
                {isFinalLine && (
                  <span
                    aria-hidden="true"
                    className="ml-2 inline-block align-[0.08em] text-[var(--az-yellow)]"
                  >
                    .
                  </span>
                )}
              </motion.span>
            </span>
          );
        })}
      </h1>

      {/* =========================================================
          DIVIDER
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{
          duration: 0.7,
          delay: 0.72,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-7 h-px w-20 origin-left bg-gradient-to-r from-[var(--az-yellow)] to-[var(--az-blue)] sm:mt-8"
      />

      {/* =========================================================
          DESCRIPTION
      ========================================================= */}

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.75,
          delay: 0.78,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="az-body-lg mt-7 max-w-2xl"
      >
        AI-powered video ads, virtual model campaigns, Meta
        advertising, and SEO strategies designed to help
        businesses capture attention, build trust, and drive
        growth.
      </motion.p>

      {/* =========================================================
          CTA GROUP
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.75,
          delay: 0.95,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-9 flex flex-wrap items-center gap-3.5"
      >
        <Button
          href={siteConfig.cta.href}
          variant="accent"
        >
          {siteConfig.cta.label}

          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
          >
            →
          </span>
        </Button>

        <Link
          href="#work"
          className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-blue)] bg-white/60 px-6 py-3.5 text-sm font-semibold text-[var(--az-navy)] shadow-[0_8px_25px_rgba(0,27,68,0.035)] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--az-blue)] hover:bg-white hover:shadow-[0_12px_30px_rgba(0,27,68,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--az-blue)] focus-visible:ring-offset-2"
        >
          Explore Our Work

          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </motion.div>

      {/* =========================================================
          SERVICE MICRO-LIST
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          delay: 1.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-11 flex flex-wrap items-center gap-x-4 gap-y-3 sm:mt-12 sm:gap-x-5"
      >
        <span className="mr-1 text-[9px] font-bold tracking-[0.16em] text-[var(--text-muted)]">
          BUILT FOR
        </span>

        {services.map((service, index) => (
          <div
            key={service}
            className="group flex items-center gap-4"
          >
            <span className="text-[9px] font-bold tracking-[0.14em] text-[var(--az-navy)]/65 transition-colors duration-300 group-hover:text-[var(--az-blue)]">
              {service}
            </span>

            {index < services.length - 1 && (
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[var(--az-blue)]/45"
              />
            )}
          </div>
        ))}
      </motion.div>

      {/* =========================================================
          SMALL TRUST SIGNAL
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          delay: 1.35,
        }}
        className="mt-8 flex items-center gap-3 text-[9px] font-bold tracking-[0.13em] text-[var(--text-muted)]"
      >
        <span
          aria-hidden="true"
          className="h-px w-8 bg-[var(--border-blue)]"
        />

        CREATIVE × PERFORMANCE

        <span
          aria-hidden="true"
          className="text-[var(--az-yellow)]"
        >
          +
        </span>

        DIGITAL GROWTH
      </motion.div>
    </div>
  );
}
"use client";

import { motion } from "motion/react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:ml-auto">
      {/* =========================================================
          AMBIENT LIGHT SYSTEM
      ========================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.75,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.4,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-16 rounded-full bg-[var(--az-blue)]/[0.09] blur-[90px]"
      />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.7,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.5,
          delay: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[var(--az-yellow)]/[0.12] blur-[80px]"
      />

      {/* =========================================================
          DECORATIVE ORBIT
      ========================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.85,
          rotate: -20,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate: 0,
        }}
        transition={{
          duration: 1.2,
          delay: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-10 hidden h-44 w-44 rounded-full border border-[var(--az-blue)]/[0.08] sm:block"
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--az-yellow)] shadow-[0_0_18px_rgba(245,184,0,0.65)]" />
      </motion.div>

      {/* =========================================================
          POWERED BY AI
      ========================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: -18,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
          delay: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-30 mb-4 flex justify-center"
      >
        <div className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-blue)] bg-white/90 px-4 py-2.5 shadow-[0_12px_35px_rgba(0,27,68,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,27,68,0.12)]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--az-yellow)] opacity-60" />

            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--az-yellow)] shadow-[0_0_10px_rgba(245,184,0,0.65)]" />
          </span>

          <span className="text-[8px] font-bold tracking-[0.17em] text-[var(--text-muted)]">
            POWERED BY
          </span>

          <span className="h-3 w-px bg-[var(--border-blue)]" />

          <span className="text-[9px] font-extrabold tracking-[0.15em] text-[var(--az-navy)]">
            AI CREATIVE
          </span>
        </div>
      </motion.div>

      {/* =========================================================
          MAIN VIDEO FRAME
      ========================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 45,
          scale: 0.94,
          rotateX: 5,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
        }}
        transition={{
          duration: 1.05,
          delay: 0.42,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 rounded-[34px] border border-white/80 bg-white/80 p-2 shadow-[0_35px_100px_rgba(0,27,68,0.17)] backdrop-blur-xl sm:rounded-[40px] sm:p-2.5"
      >
        {/* Outer glow line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[34px] bg-gradient-to-br from-white via-transparent to-[var(--az-blue)]/[0.10] opacity-80 sm:rounded-[40px]"
        />

        <div className="relative overflow-hidden rounded-[28px] bg-[var(--az-navy)] shadow-inner sm:rounded-[32px]">
          {/* Video */}
          <div className="relative aspect-[9/16] overflow-hidden">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/brand/logo.png"
              aria-label="AZ SCALE AI-powered advertisement showcase"
            >
              <source
                src="/videos/hero-ad.mp4"
                type="video/mp4"
              />
            </video>

            {/* Cinematic overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(0,27,68,0.12)] via-transparent to-[rgba(0,27,68,0.5)]"
            />

            {/* Subtle vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.22)]"
            />

            {/* Top video marker */}
            <div className="absolute left-4 top-4 sm:left-5 sm:top-5">
              <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-2 backdrop-blur-xl">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--az-yellow)] shadow-[0_0_10px_rgba(245,184,0,0.8)]" />

                <span className="text-[8px] font-bold tracking-[0.16em] text-white">
                  AI VIDEO AD
                </span>
              </div>
            </div>

            {/* Bottom video identity */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
              <div className="rounded-[18px] border border-white/15 bg-black/20 p-3.5 backdrop-blur-xl sm:p-4">
                <p className="text-[8px] font-bold tracking-[0.16em] text-white/55">
                  AZ SCALE DIGITAL AI STUDIO
                </p>

                <p className="mt-1 text-xs font-semibold leading-5 text-white sm:text-sm">
                  Creative built to capture attention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* =========================================================
          GROWTH PILL
      ========================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 18,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.75,
          delay: 1.02,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-30 -mt-1 flex justify-center"
      >
        <div className="group inline-flex items-center gap-3 rounded-full border border-[var(--az-yellow)]/30 bg-[var(--az-yellow)] px-5 py-3 shadow-[0_16px_45px_rgba(245,184,0,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(245,184,0,0.3)]">
          <span className="text-[8px] font-extrabold tracking-[0.17em] text-[var(--az-navy)]/55">
            THE GOAL
          </span>

          <span
            aria-hidden="true"
            className="h-3.5 w-px bg-[var(--az-navy)]/20"
          />

          <span className="text-[10px] font-extrabold tracking-[0.02em] text-[var(--az-navy)] sm:text-xs">
            ATTENTION
          </span>

          <span
            aria-hidden="true"
            className="text-[var(--az-navy)]/55 transition-transform duration-300 group-hover:translate-x-0.5"
          >
            →
          </span>

          <span className="text-[10px] font-extrabold tracking-[0.02em] text-[var(--az-navy)] sm:text-xs">
            GROWTH
          </span>
        </div>
      </motion.div>

      {/* =========================================================
          SIDE MICRO DATA
      ========================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          x: 16,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 0.7,
          delay: 1.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute -right-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        <span className="h-12 w-px bg-gradient-to-b from-transparent via-[var(--border-blue)] to-transparent" />

        <span className="[writing-mode:vertical-rl] text-[8px] font-bold tracking-[0.22em] text-[var(--text-muted)]">
          CREATIVE × PERFORMANCE
        </span>

        <span className="h-12 w-px bg-gradient-to-b from-transparent via-[var(--border-blue)] to-transparent" />
      </motion.div>
    </div>
  );
}
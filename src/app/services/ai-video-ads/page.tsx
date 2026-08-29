"use client";

import Link from "next/link";
import { motion } from "motion/react";

const capabilities = [
  {
    number: "01",
    title: "AI Video Production",
    description:
      "Scroll-stopping advertising videos built with modern AI production workflows and creative direction.",
  },
  {
    number: "02",
    title: "Creative Direction",
    description:
      "We turn your product, offer, or idea into a visual concept designed around attention and conversion.",
  },
  {
    number: "03",
    title: "Short-Form Ads",
    description:
      "Vertical-first creative designed for Instagram, Facebook, TikTok, Reels, and modern paid media.",
  },
  {
    number: "04",
    title: "Creative Variations",
    description:
      "Multiple hooks, concepts, visuals, and messaging angles created for testing and optimization.",
  },
];

const process = [
  {
    number: "01",
    title: "Strategy",
    description:
      "We understand your product, audience, offer, and objective before creating the concept.",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "We develop the hook, visual direction, messaging, and creative structure.",
  },
  {
    number: "03",
    title: "Production",
    description:
      "AI-powered production turns the concept into polished, platform-ready advertising creative.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "Creative insights help identify stronger angles and create new variations for testing.",
  },
];

export default function AIVideoAdsPage() {
  return (
    <main className="overflow-hidden bg-white text-[var(--az-navy)]">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[var(--az-navy)]">
        {/* Background atmosphere */}
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-[var(--az-blue)]/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[var(--az-yellow)]/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="az-container relative z-10 flex min-h-[90vh] items-center py-32 lg:py-40">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            {/* Hero copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <Link
                  href="/#services"
                  className="group inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.16em] text-white/50 transition-colors hover:text-[var(--az-yellow)]"
                >
                  <span className="transition-transform duration-300 group-hover:-translate-x-1">
                    ←
                  </span>

                  ALL SERVICES
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12 }}
                className="mt-12"
              >
                <div className="mb-7 flex items-center gap-3">
                  <span className="text-sm font-bold tracking-[0.14em] text-[var(--az-yellow)]">
                    01
                  </span>

                  <span className="h-px w-10 bg-white/20" />

                  <span className="text-[10px] font-bold tracking-[0.16em] text-white/45">
                    AI CREATIVE
                  </span>
                </div>

                <h1 className="max-w-4xl text-6xl font-bold leading-[0.9] tracking-[-0.06em] text-white sm:text-7xl md:text-8xl lg:text-[7.5rem]">
                  AI Video
                  <span className="block text-[var(--az-yellow)]">
                    Ads.
                  </span>
                </h1>

                <p className="mt-9 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
                  Scroll-stopping advertising creative built with AI,
                  strategic thinking, and visual storytelling designed
                  to turn attention into opportunity.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <a
                    href="https://wa.me/923321953849"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full bg-[var(--az-yellow)] px-6 py-3.5 text-sm font-bold text-[var(--az-navy)] shadow-[0_12px_40px_rgba(245,184,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(245,184,0,0.3)]"
                  >
                    Start a Conversation

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>

                  <Link
                    href="#capabilities"
                    className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5"
                  >
                    Explore the service

                    <span>↓</span>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* =====================================================
                HERO VISUAL
            ===================================================== */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 1,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto w-full max-w-[420px]"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-10 rounded-full bg-[var(--az-blue)]/20 blur-3xl"
              />

              {/* =================================================
                  CENTERED TOP BADGE
              ================================================= */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.7,
                }}
                className="absolute -top-16 left-1/2 z-20 -translate-x-1/2"
              >
                <div className="rounded-2xl border border-white/10 bg-white px-5 py-3 text-center shadow-2xl">
                  <p className="text-[9px] font-bold tracking-[0.12em] text-[var(--text-muted)]">
                    CREATIVE
                  </p>

                  <p className="mt-1 text-sm font-bold text-[var(--az-navy)]">
                    AI POWERED
                  </p>
                </div>
              </motion.div>

              {/* Main video card */}
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-2 shadow-[0_40px_100px_rgba(0,0,0,0.35)] backdrop-blur-sm">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[26px] bg-black">
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/brand/logo.png"
                    aria-label="AZ SCALE AI video advertisement"
                  >
                    <source
                      src="/videos/hero-ad.mp4"
                      type="video/mp4"
                    />
                  </video>

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60"
                  />

                  <div className="absolute left-5 top-5">
                    <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3.5 py-2 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--az-yellow)]" />

                      <span className="text-[9px] font-bold tracking-[0.14em] text-white">
                        AI VIDEO AD
                      </span>
                    </div>
                  </div>

                  <div className="absolute inset-x-5 bottom-5">
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-4 backdrop-blur-md">
                      <p className="text-[9px] font-bold tracking-[0.15em] text-white/45">
                        AZ SCALE DIGITAL AI STUDIO
                      </p>

                      <p className="mt-1 text-sm font-semibold text-white">
                        Built for the attention economy.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* =================================================
                  CENTERED BOTTOM BADGE
              ================================================= */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.85,
                }}
                className="absolute -bottom-16 left-1/2 z-20 -translate-x-1/2"
              >
                <div className="rounded-full bg-[var(--az-yellow)] px-6 py-3 shadow-[0_20px_50px_rgba(245,184,0,0.2)]">
                  <span className="whitespace-nowrap text-[10px] font-extrabold tracking-[0.08em] text-[var(--az-navy)]">
                    ATTENTION → GROWTH
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          INTRO
      ========================================================= */}
      <section className="relative py-24 sm:py-32">
        <div className="az-container">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--az-blue)]">
                WHY AI VIDEO
              </p>
            </div>

            <div>
              <h2 className="max-w-5xl text-4xl font-bold leading-[1] tracking-[-0.05em] text-[var(--az-navy)] sm:text-5xl lg:text-7xl">
                Your audience scrolls fast.
                <span className="text-[var(--az-blue)]">
                  {" "}
                  Your creative needs to move faster.
                </span>
              </h2>

              <p className="mt-8 max-w-3xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                Traditional production can be slow, expensive, and
                difficult to scale. AI gives brands the ability to
                explore more concepts, create more variations, and
                produce compelling advertising creative at a much
                faster pace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CAPABILITIES
      ========================================================= */}
      <section
        id="capabilities"
        className="bg-[var(--background-soft)] py-24 sm:py-32"
      >
        <div className="az-container">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--az-yellow)]">
                WHAT WE CREATE
              </p>

              <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-[0.95] tracking-[-0.05em] text-[var(--az-navy)] sm:text-5xl lg:text-6xl">
                Creative built around
                <span className="block text-[var(--az-blue)]">
                  attention.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[var(--text-secondary)]">
              Every asset has a job — stop the scroll, communicate
              the value, create curiosity, and move the audience
              toward action.
            </p>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-[var(--border-light)] bg-[var(--border-light)] md:grid-cols-2">
            {capabilities.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="group relative min-h-[280px] bg-white p-7 transition-colors duration-500 hover:bg-[var(--az-navy)] sm:p-9 lg:p-11"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[0.12em] text-[var(--az-blue)] group-hover:text-[var(--az-yellow)]">
                    {item.number}
                  </span>

                  <span className="text-xl text-[var(--az-navy)]/20 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white/40">
                    ↗
                  </span>
                </div>

                <div className="mt-16">
                  <h3 className="text-2xl font-bold tracking-[-0.035em] text-[var(--az-navy)] transition-colors duration-500 group-hover:text-white sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-[var(--text-secondary)] transition-colors duration-500 group-hover:text-white/55">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          PROCESS
      ========================================================= */}
      <section className="py-24 sm:py-32">
        <div className="az-container">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--az-blue)]">
                OUR PROCESS
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-[0.95] tracking-[-0.05em] text-[var(--az-navy)] sm:text-5xl lg:text-6xl">
                From idea
                <span className="block text-[var(--az-yellow)]">
                  to impact.
                </span>
              </h2>
            </div>

            <div className="divide-y divide-[var(--border-light)]">
              {process.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="grid gap-5 py-8 sm:grid-cols-[80px_0.7fr_1fr] sm:gap-8"
                >
                  <span className="text-sm font-bold tracking-[0.12em] text-[var(--az-blue)]">
                    {item.number}
                  </span>

                  <h3 className="text-xl font-bold tracking-[-0.03em] text-[var(--az-navy)]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}
      <section className="relative overflow-hidden bg-[var(--az-navy)] py-28 sm:py-36">
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[var(--az-blue)]/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[var(--az-yellow)]/10 blur-3xl"
        />

        <div className="az-container relative z-10">
          <div className="max-w-4xl">
            <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--az-yellow)]">
              READY TO CREATE?
            </p>

            <h2 className="mt-6 text-5xl font-bold leading-[0.9] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl">
              Let&apos;s make
              <span className="block text-[var(--az-yellow)]">
                something impossible to ignore.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-7 text-white/55 sm:text-lg">
              Tell us what you&apos;re selling, who you want to reach,
              and what you want to achieve. We&apos;ll turn the idea
              into creative built for attention.
            </p>

            <div className="mt-10">
              <a
                href="https://wa.me/923321953849"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--az-yellow)] px-7 py-4 text-sm font-bold text-[var(--az-navy)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(245,184,0,0.25)]"
              >
                Start a Conversation

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
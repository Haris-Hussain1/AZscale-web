"use client";

import Link from "next/link";
import { motion } from "motion/react";

const capabilities = [
  {
    number: "01",
    title: "Campaign Strategy",
    description:
      "We structure campaigns around your offer, audience, business objectives, budget, and customer journey.",
  },
  {
    number: "02",
    title: "Facebook Advertising",
    description:
      "Reach relevant audiences through strategically structured Facebook campaigns built around measurable objectives.",
  },
  {
    number: "03",
    title: "Instagram Advertising",
    description:
      "Turn attention into action with visual-first campaigns designed for Instagram feeds, Stories, Reels, and placements.",
  },
  {
    number: "04",
    title: "Creative Testing",
    description:
      "Test different hooks, messages, visuals, offers, and formats to identify stronger creative opportunities.",
  },
  {
    number: "05",
    title: "Audience Targeting",
    description:
      "Build audience strategies that connect your offer with people who are more likely to engage and convert.",
  },
  {
    number: "06",
    title: "Performance Optimization",
    description:
      "Continuously evaluate campaign signals and refine creative, audiences, placements, and budget allocation.",
  },
];

const process = [
  {
    number: "01",
    title: "Audit",
    description:
      "We understand your existing campaigns, account structure, offer, audience, creative, and current performance.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "We build a campaign approach around your business objective, customer journey, audience, and budget.",
  },
  {
    number: "03",
    title: "Launch",
    description:
      "Campaigns, audiences, creative variations, tracking, and testing structures are prepared for launch.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "We analyze performance signals and continuously improve the elements that influence campaign efficiency.",
  },
];

const metrics = [
  {
    value: "01",
    label: "Creative",
    description: "Better hooks, formats, messages, and visual concepts.",
  },
  {
    value: "02",
    label: "Audience",
    description: "More intentional targeting around your ideal customers.",
  },
  {
    value: "03",
    label: "Testing",
    description: "Structured experimentation to find stronger opportunities.",
  },
  {
    value: "04",
    label: "Growth",
    description: "Optimization focused on meaningful business outcomes.",
  },
];

export default function MetaAdsPage() {
  return (
    <main className="overflow-hidden bg-white text-[var(--az-navy)]">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[var(--az-navy)]">
        {/* Ambient atmosphere */}
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.55, 0.9, 0.55],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-48 -top-48 h-[700px] w-[700px] rounded-full bg-[var(--az-blue)]/20 blur-3xl"
        />

        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.35, 0.65, 0.35],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-48 -left-48 h-[600px] w-[600px] rounded-full bg-[var(--az-yellow)]/10 blur-3xl"
        />

        {/* Grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="az-container relative z-10 flex min-h-[90vh] items-center py-28 lg:py-36">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            {/* Hero copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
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
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-12"
              >
                <div className="mb-7 flex items-center gap-3">
                  <span className="text-sm font-bold tracking-[0.14em] text-[var(--az-yellow)]">
                    03
                  </span>

                  <span className="h-px w-10 bg-white/20" />

                  <span className="text-[10px] font-bold tracking-[0.16em] text-white/45">
                    PERFORMANCE MARKETING
                  </span>
                </div>

                <h1 className="max-w-5xl text-6xl font-bold leading-[0.88] tracking-[-0.065em] text-white sm:text-7xl md:text-8xl lg:text-[7.2rem]">
                  Meta
                  <span className="block text-[var(--az-yellow)]">
                    Ads.
                  </span>
                </h1>

                <p className="mt-9 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
                  Turn attention into customers with strategic Facebook
                  and Instagram advertising built around creative,
                  audience, testing, and performance.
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
                    className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5"
                  >
                    Explore the service

                    <span className="transition-transform duration-300 group-hover:translate-y-1">
                      ↓
                    </span>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* =====================================================
                HERO VISUAL
                Same centered-badge treatment as AI Video Ads
            ===================================================== */}
            <motion.div
              initial={{
                opacity: 0,
                y: 50,
                scale: 0.94,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: 1,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto w-full max-w-[470px] pt-14 pb-14"
            >
              {/* Main glow */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.45, 0.8, 0.45],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-10 rounded-full bg-[var(--az-blue)]/20 blur-3xl"
              />

              {/* =================================================
                  TOP CENTER BADGE
              ================================================= */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{
                  opacity: 1,
                  y: [0, -5, 0],
                }}
                transition={{
                  opacity: {
                    duration: 0.7,
                    delay: 0.7,
                  },
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute left-1/2 top-0 z-20 -translate-x-1/2 rounded-2xl border border-white/10 bg-white px-5 py-3 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--az-yellow)] text-xs font-extrabold text-[var(--az-navy)]">
                    ↗
                  </span>

                  <div>
                    <p className="text-[8px] font-bold tracking-[0.14em] text-[var(--text-muted)]">
                      PERFORMANCE
                    </p>

                    <p className="mt-0.5 text-sm font-bold text-[var(--az-navy)]">
                      DATA DRIVEN
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Analytics interface */}
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.06] p-3 shadow-[0_40px_100px_rgba(0,0,0,0.4)] backdrop-blur-sm">
                <div className="overflow-hidden rounded-[25px] border border-white/10 bg-[#f7f9fc]">
                  {/* Window header */}
                  <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[var(--az-yellow)]" />

                      <span className="text-[9px] font-bold tracking-[0.14em] text-slate-500">
                        CAMPAIGN PERFORMANCE
                      </span>
                    </div>

                    <span className="rounded-full bg-[#eaf5fc] px-2.5 py-1 text-[8px] font-bold tracking-[0.1em] text-[var(--az-blue)]">
                      LIVE
                    </span>
                  </div>

                  <div className="p-5">
                    {/* Main metric */}
                    <div className="rounded-2xl bg-[var(--az-navy)] p-5">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-[8px] font-bold tracking-[0.14em] text-white/45">
                            CAMPAIGN SIGNAL
                          </p>

                          <p className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-white">
                            GROWTH
                          </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--az-yellow)] text-sm font-bold text-[var(--az-navy)]">
                          ↗
                        </div>
                      </div>

                      {/* Graph */}
                      <div className="mt-8 flex h-28 items-end gap-2">
                        {[
                          28, 38, 32, 50, 46, 63, 57, 72, 68, 88, 82, 100,
                        ].map((height, index) => (
                          <motion.div
                            key={index}
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{
                              duration: 0.8,
                              delay: 0.6 + index * 0.06,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex-1 rounded-t-md bg-gradient-to-t from-[var(--az-blue)] to-[var(--az-bright-blue)]"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-slate-200 bg-white p-4">
                        <p className="text-[8px] font-bold tracking-[0.12em] text-slate-400">
                          CREATIVE
                        </p>

                        <p className="mt-2 text-xl font-extrabold tracking-[-0.04em] text-[var(--az-navy)]">
                          TEST
                        </p>

                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full w-[78%] rounded-full bg-[var(--az-blue)]" />
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-4">
                        <p className="text-[8px] font-bold tracking-[0.12em] text-slate-400">
                          AUDIENCE
                        </p>

                        <p className="mt-2 text-xl font-extrabold tracking-[-0.04em] text-[var(--az-navy)]">
                          SCALE
                        </p>

                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full w-[64%] rounded-full bg-[var(--az-yellow)]" />
                        </div>
                      </div>
                    </div>

                    {/* Bottom label */}
                    <div className="mt-3 flex items-center justify-between rounded-2xl bg-white p-4">
                      <div>
                        <p className="text-[8px] font-bold tracking-[0.13em] text-slate-400">
                          AZ SCALE
                        </p>

                        <p className="mt-1 text-xs font-bold text-[var(--az-navy)]">
                          Creative + Audience + Optimization
                        </p>
                      </div>

                      <span className="text-lg text-[var(--az-blue)]">
                        ↗
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* =================================================
                  BOTTOM CENTER BADGE
              ================================================= */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{
                  opacity: 1,
                  y: [0, 5, 0],
                }}
                transition={{
                  opacity: {
                    duration: 0.7,
                    delay: 0.9,
                  },
                  y: {
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--az-yellow)] px-5 py-3 shadow-[0_20px_50px_rgba(245,184,0,0.2)]"
              >
                <span className="text-[10px] font-extrabold tracking-[0.08em] text-[var(--az-navy)]">
                  TEST → LEARN → OPTIMIZE
                </span>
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
                WHY META ADS
              </p>
            </div>

            <div>
              <h2 className="max-w-5xl text-4xl font-bold leading-[1] tracking-[-0.05em] text-[var(--az-navy)] sm:text-5xl lg:text-7xl">
                Great advertising is not just about
                <span className="text-[var(--az-blue)]">
                  {" "}
                  reaching people.
                </span>
              </h2>

              <p className="mt-8 max-w-3xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                Effective Meta advertising connects the right
                audience with the right message at the right moment.
                We combine creative thinking, campaign strategy,
                audience insights, and continuous testing to build
                advertising systems designed for growth.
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
                WHAT WE DO
              </p>

              <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-[0.95] tracking-[-0.05em] text-[var(--az-navy)] sm:text-5xl lg:text-6xl">
                Advertising built around
                <span className="block text-[var(--az-blue)]">
                  continuous improvement.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[var(--text-secondary)]">
              We connect strategy, creative, audience, and
              optimization into one advertising system instead of
              treating campaigns as isolated pieces.
            </p>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-[var(--border-light)] bg-[var(--border-light)] md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{
                  opacity: 0,
                  y: 25,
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
                  duration: 0.6,
                  delay: index * 0.07,
                }}
                className="group relative min-h-[270px] overflow-hidden bg-white p-7 transition-colors duration-500 hover:bg-[var(--az-navy)] sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[var(--az-blue)]/0 blur-3xl transition-all duration-700 group-hover:bg-[var(--az-blue)]/30"
                />

                <div className="relative flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[0.12em] text-[var(--az-blue)] group-hover:text-[var(--az-yellow)]">
                    {item.number}
                  </span>

                  <span className="text-xl text-[var(--az-navy)]/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white/40">
                    ↗
                  </span>
                </div>

                <div className="relative mt-14">
                  <h3 className="text-2xl font-bold tracking-[-0.035em] text-[var(--az-navy)] transition-colors duration-500 group-hover:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)] transition-colors duration-500 group-hover:text-white/55">
                    {item.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--az-yellow)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          PERFORMANCE SYSTEM
      ========================================================= */}
      <section className="py-24 sm:py-32">
        <div className="az-container">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--az-blue)]">
                THE SYSTEM
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-[0.95] tracking-[-0.05em] text-[var(--az-navy)] sm:text-5xl lg:text-6xl">
                Better campaigns come from
                <span className="block text-[var(--az-yellow)]">
                  better signals.
                </span>
              </h2>

              <p className="mt-7 max-w-md text-sm leading-7 text-[var(--text-secondary)]">
                Instead of relying on one creative or one audience,
                we create a system where campaign signals inform
                what gets tested and improved next.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {metrics.map((item, index) => (
                <motion.div
                  key={item.value}
                  initial={{
                    opacity: 0,
                    y: 25,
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
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="group relative overflow-hidden rounded-[24px] border border-[var(--border-light)] bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--az-blue)] hover:shadow-[0_25px_60px_rgba(0,27,68,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold tracking-[0.12em] text-[var(--az-blue)]">
                      {item.value}
                    </span>

                    <span className="text-[var(--az-blue)]/30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--az-blue)]">
                      ↗
                    </span>
                  </div>

                  <h3 className="mt-10 text-2xl font-bold tracking-[-0.035em] text-[var(--az-navy)]">
                    {item.label}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                    {item.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--az-yellow)] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          PROCESS
      ========================================================= */}
      <section className="bg-[var(--background-soft)] py-24 sm:py-32">
        <div className="az-container">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--az-blue)]">
                OUR PROCESS
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-[0.95] tracking-[-0.05em] text-[var(--az-navy)] sm:text-5xl lg:text-6xl">
                From strategy
                <span className="block text-[var(--az-yellow)]">
                  to scale.
                </span>
              </h2>
            </div>

            <div className="divide-y divide-[var(--border-light)]">
              {process.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{
                    opacity: 0,
                    x: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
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
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[var(--az-blue)]/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[var(--az-yellow)]/10 blur-3xl"
        />

        <div className="az-container relative z-10">
          <div className="max-w-5xl">
            <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--az-yellow)]">
              READY TO GROW?
            </p>

            <h2 className="mt-6 text-5xl font-bold leading-[0.9] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl">
              Stop guessing.
              <span className="block text-[var(--az-yellow)]">
                Start testing.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-7 text-white/55 sm:text-lg">
              Tell us about your business, your audience, and what
              you want your advertising to achieve. We&apos;ll build
              a strategy around the opportunity.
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
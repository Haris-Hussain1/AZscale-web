"use client";

import Link from "next/link";
import { motion } from "motion/react";

const capabilities = [
  {
    number: "01",
    title: "AI Virtual Models",
    description:
      "Create realistic AI-generated models that showcase your products across different looks, styles, demographics, and campaign concepts.",
  },
  {
    number: "02",
    title: "Product Campaigns",
    description:
      "Turn product photography into complete campaign concepts designed for social media, advertising, e-commerce, and digital marketing.",
  },
  {
    number: "03",
    title: "Lifestyle Visuals",
    description:
      "Place products into visually compelling lifestyle environments without the limitations of traditional studio production.",
  },
  {
    number: "04",
    title: "Creative Variations",
    description:
      "Explore different models, outfits, environments, compositions, and visual directions to discover stronger creative angles.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your product, audience, positioning, visual identity, and campaign objective.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We develop the model direction, styling, environment, composition, and overall visual concept.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "AI-powered workflows transform the concept into polished product and campaign visuals.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "We refine the strongest concepts and create variations suited to your marketing channels.",
  },
];

const useCases = [
  "Fashion & apparel",
  "Beauty & cosmetics",
  "E-commerce products",
  "Lifestyle brands",
  "Accessories",
  "Product launches",
];

export default function VirtualModelsPage() {
  return (
    <main className="overflow-hidden bg-white text-[var(--az-navy)]">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[var(--az-navy)]">
        {/* Atmospheric glow */}
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 -top-40 h-[650px] w-[650px] rounded-full bg-[var(--az-blue)]/20 blur-3xl"
        />

        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-52 -left-52 h-[600px] w-[600px] rounded-full bg-[var(--az-yellow)]/10 blur-3xl"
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

        <div className="az-container relative z-10 flex min-h-[90vh] items-center py-32 lg:py-40">
          <div className="grid w-full items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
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
                    02
                  </span>

                  <span className="h-px w-10 bg-white/20" />

                  <span className="text-[10px] font-bold tracking-[0.16em] text-white/45">
                    AI VISUAL STUDIO
                  </span>
                </div>

                <h1 className="max-w-5xl text-6xl font-bold leading-[0.88] tracking-[-0.065em] text-white sm:text-7xl md:text-8xl lg:text-[7.2rem]">
                  Virtual
                  <span className="block text-[var(--az-yellow)]">
                    Models.
                  </span>
                </h1>

                <p className="mt-9 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
                  Bring products to life with AI-generated models,
                  environments, and campaign visuals designed to make
                  your brand look impossible to ignore.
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
              className="relative mx-auto w-full max-w-[430px]"
            >
              {/* Glow */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scale: [1, 1.06, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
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
                    AI GENERATED
                  </p>
                </div>
              </motion.div>

              {/* Main visual */}
              <div className="relative overflow-visible rounded-[34px] border border-white/10 bg-white/5 p-2 shadow-[0_40px_100px_rgba(0,0,0,0.4)] backdrop-blur-sm">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0a315e] via-[#00224d] to-[#001229]">
                  {/* Abstract AI model visual */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,163,224,0.3),transparent_38%),radial-gradient(circle_at_75%_75%,rgba(245,184,0,0.16),transparent_30%)]"
                  />

                  {/* Decorative frame */}
                  <div className="absolute inset-7 rounded-[22px] border border-white/10" />

                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-x-12 top-14 bottom-12 flex items-center justify-center"
                  >
                    <div className="relative h-full w-full">
                      {/* Stylized model silhouette */}
                      <div className="absolute left-1/2 top-[10%] h-28 w-28 -translate-x-1/2 rounded-full border border-white/20 bg-white/10 shadow-[0_0_80px_rgba(0,163,224,0.25)] backdrop-blur-md" />

                      <div className="absolute bottom-0 left-1/2 h-[58%] w-[62%] -translate-x-1/2 rounded-t-[48%] border border-white/15 bg-gradient-to-b from-white/12 to-white/[0.03] shadow-[0_0_100px_rgba(0,114,206,0.2)] backdrop-blur-sm" />

                      {/* Light accents */}
                      <div className="absolute left-[16%] top-[32%] h-20 w-1 rounded-full bg-[var(--az-yellow)] opacity-70 blur-[1px]" />

                      <div className="absolute right-[14%] top-[42%] h-28 w-1 rounded-full bg-[var(--az-blue)] opacity-80 blur-[1px]" />
                    </div>
                  </motion.div>

                  {/* Top label */}
                  <div className="absolute left-5 top-5">
                    <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3.5 py-2 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--az-yellow)]" />

                      <span className="text-[9px] font-bold tracking-[0.14em] text-white">
                        AI VIRTUAL MODEL
                      </span>
                    </div>
                  </div>

                  {/* Bottom card */}
                  <div className="absolute inset-x-5 bottom-5">
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-4 backdrop-blur-md">
                      <p className="text-[9px] font-bold tracking-[0.15em] text-white/45">
                        AZ SCALE AI VISUAL STUDIO
                      </p>

                      <p className="mt-1 text-sm font-semibold text-white">
                        One product. Endless creative possibilities.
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
                    MORE VISUALS → MORE OPTIONS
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
                WHY VIRTUAL MODELS
              </p>
            </div>

            <div>
              <h2 className="max-w-5xl text-4xl font-bold leading-[1] tracking-[-0.05em] text-[var(--az-navy)] sm:text-5xl lg:text-7xl">
                Your product deserves more than one
                <span className="text-[var(--az-blue)]"> photo.</span>
              </h2>

              <p className="mt-8 max-w-3xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                Modern brands need more visual content than ever.
                AI-powered virtual models allow businesses to create
                fresh campaign concepts, explore different audiences,
                and produce compelling product visuals without
                traditional production constraints.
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
                Product visuals without
                <span className="block text-[var(--az-blue)]">
                  creative limits.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[var(--text-secondary)]">
              From virtual models to lifestyle environments, we
              create visual systems that give your brand more ways
              to communicate and sell.
            </p>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-[var(--border-light)] bg-[var(--border-light)] md:grid-cols-2">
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
                  delay: index * 0.08,
                }}
                className="group relative min-h-[280px] overflow-hidden bg-white p-7 transition-colors duration-500 hover:bg-[var(--az-navy)] sm:p-9 lg:p-11"
              >
                {/* Hover glow */}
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

                <div className="relative mt-16">
                  <h3 className="text-2xl font-bold tracking-[-0.035em] text-[var(--az-navy)] transition-colors duration-500 group-hover:text-white sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-md text-sm leading-7 text-[var(--text-secondary)] transition-colors duration-500 group-hover:text-white/55">
                    {item.description}
                  </p>
                </div>

                {/* Bottom indicator */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--az-yellow)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          USE CASES
      ========================================================= */}
      <section className="py-24 sm:py-32">
        <div className="az-container">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--az-blue)]">
                BUILT FOR BRANDS
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-[0.95] tracking-[-0.05em] text-[var(--az-navy)] sm:text-5xl lg:text-6xl">
                One visual system.
                <span className="block text-[var(--az-yellow)]">
                  Many possibilities.
                </span>
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {useCases.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{
                    opacity: 0,
                    y: 20,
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
                    duration: 0.5,
                    delay: index * 0.06,
                  }}
                  className="group flex min-h-[100px] items-center justify-between rounded-2xl border border-[var(--border-light)] bg-white px-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--az-blue)] hover:shadow-[0_15px_40px_rgba(0,27,68,0.07)]"
                >
                  <span className="text-sm font-semibold text-[var(--az-navy)]">
                    {item}
                  </span>

                  <span className="text-[var(--az-blue)] opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                    ↗
                  </span>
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
                From product
                <span className="block text-[var(--az-yellow)]">
                  to campaign.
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
              READY TO CREATE?
            </p>

            <h2 className="mt-6 text-5xl font-bold leading-[0.9] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl">
              Give your products
              <span className="block text-[var(--az-yellow)]">
                a new perspective.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-7 text-white/55 sm:text-lg">
              Tell us what you are selling, who you want to reach,
              and what kind of visual world you want to create.
              We&apos;ll turn it into campaign-ready creative.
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
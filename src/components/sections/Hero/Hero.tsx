import { HeroContent } from "./HeroContent";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden bg-white"
    >
      {/* =========================================================
          BACKGROUND SYSTEM
      ========================================================= */}

      {/* Soft blue atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18%] top-[8%] h-[620px] w-[620px] rounded-full bg-[var(--az-blue)]/[0.055] blur-[120px]"
      />

      {/* Warm yellow atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[22%] right-[8%] h-[520px] w-[520px] rounded-full bg-[var(--az-yellow)]/[0.075] blur-[120px]"
      />

      {/* Editorial grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,27,68,0.028)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,27,68,0.028)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      {/* Fading grid mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,transparent_0%,transparent_30%,rgba(255,255,255,0.75)_68%,white_100%)]"
      />

      {/* Top ambient line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,1200px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--border-blue)] to-transparent"
      />

      {/* =========================================================
          MAIN HERO
      ========================================================= */}

      <div className="az-container relative flex min-h-screen items-center pb-24 pt-28 sm:pb-28 lg:pb-32 lg:pt-32">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-20">
          {/* Content */}
          <HeroContent />

          {/* Visual */}
          <HeroVisual />
        </div>
      </div>

      {/* =========================================================
          DESKTOP SERVICE MARQUEE
      ========================================================= */}

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 hidden w-full border-t border-[var(--border-light)] bg-white/75 backdrop-blur-xl lg:block"
      >
        <div className="az-container">
          <div className="flex h-[58px] items-center justify-between">
            <div className="flex items-center gap-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--az-yellow)] shadow-[0_0_12px_rgba(245,184,0,0.5)]" />

              <span className="text-[9px] font-extrabold tracking-[0.18em] text-[var(--text-muted)]">
                WHAT WE DO
              </span>
            </div>

            <div className="flex items-center gap-7">
              {[
                "AI VIDEO ADS",
                "VIRTUAL MODELS",
                "META ADS",
                "SEO",
              ].map((service, index) => (
                <div
                  key={service}
                  className="flex items-center gap-7"
                >
                  <span className="text-[9px] font-bold tracking-[0.15em] text-[var(--az-navy)]/65 transition-colors duration-300 hover:text-[var(--az-blue)]">
                    {service}
                  </span>

                  {index < 3 && (
                    <span className="h-1 w-1 rounded-full bg-[var(--az-blue)]/50" />
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[9px] font-bold tracking-[0.16em] text-[var(--text-muted)]">
                DIGITAL GROWTH
              </span>

              <span
                aria-hidden="true"
                className="text-[var(--az-blue)]"
              >
                →
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          MOBILE SERVICE RAIL
      ========================================================= */}

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full border-t border-[var(--border-light)] bg-white/80 backdrop-blur-xl lg:hidden"
      >
        <div className="az-container overflow-hidden">
          <div className="flex h-14 items-center gap-6 whitespace-nowrap">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--az-yellow)]" />

            {[
              "AI VIDEO ADS",
              "VIRTUAL MODELS",
              "META ADS",
              "SEO",
            ].map((service, index) => (
              <div
                key={service}
                className="flex shrink-0 items-center gap-6"
              >
                <span className="text-[8px] font-bold tracking-[0.15em] text-[var(--az-navy)]/65">
                  {service}
                </span>

                {index < 3 && (
                  <span className="h-1 w-1 rounded-full bg-[var(--az-blue)]/50" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
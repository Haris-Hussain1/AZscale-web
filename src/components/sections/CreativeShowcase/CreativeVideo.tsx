"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";

export function CreativeVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayback = async () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      await video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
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
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative mt-16 lg:mt-20"
    >
      {/* Main frame */}
      <div className="relative overflow-hidden rounded-[28px] border border-[var(--border-light)] bg-[var(--az-navy)] p-1.5 shadow-[0_30px_80px_rgba(0,27,68,0.12)] sm:rounded-[36px] sm:p-2">
        <div className="relative aspect-video overflow-hidden rounded-[22px] bg-[var(--az-navy)] sm:rounded-[28px]">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-contain"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="AZ SCALE AI advertisement creative"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          >
            <source src="/videos/hero-ad.mp4" type="video/mp4" />
          </video>

          {/* Readability overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
          />

          {/* Top label */}
          <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
            <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--az-yellow)]" />

              <span className="text-[9px] font-bold tracking-[0.15em] text-white">
                AI VIDEO AD
              </span>
            </div>
          </div>

          {/* Center play control */}
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:scale-105 hover:bg-black/40 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-20 sm:w-20"
          >
            {isPlaying ? (
              <span className="flex gap-1.5">
                <span className="h-5 w-1 rounded-full bg-white" />
                <span className="h-5 w-1 rounded-full bg-white" />
              </span>
            ) : (
              <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[13px] border-y-transparent border-l-white" />
            )}
          </button>

          {/* Bottom content */}
          <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[9px] font-bold tracking-[0.15em] text-white/60">
                  AZ SCALE DIGITAL AI STUDIO
                </p>

                <h3 className="mt-2 max-w-lg text-xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                  Advertising built for the attention economy.
                </h3>
              </div>

              <span className="hidden shrink-0 rounded-full bg-[var(--az-yellow)] px-4 py-2.5 text-[10px] font-bold tracking-[0.1em] text-[var(--az-navy)] sm:inline-flex">
                AI CREATIVE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-2">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {["AI VIDEO", "SOCIAL ADS", "VIRTUAL MODELS"].map(
            (item, index) => (
              <div
                key={item}
                className="flex items-center gap-5"
              >
                <span className="text-[9px] font-bold tracking-[0.14em] text-[var(--text-muted)]">
                  {item}
                </span>

                {index < 2 && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-[var(--az-blue)]"
                  />
                )}
              </div>
            ),
          )}
        </div>

        <span className="text-[9px] font-bold tracking-[0.14em] text-[var(--text-muted)]">
          SCROLL TO EXPLORE
        </span>
      </div>
    </motion.div>
  );
}
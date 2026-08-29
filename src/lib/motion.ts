import type { Transition } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;

export const transitions = {
  fast: {
    duration: 0.3,
    ease,
  },

  normal: {
    duration: 0.6,
    ease,
  },

  slow: {
    duration: 0.9,
    ease,
  },
} satisfies Record<string, Transition>;

export const viewport = {
  once: true,
  amount: 0.2,
} as const;
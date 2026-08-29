"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  once?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.8,
  once = true,
  ...props
}: RevealProps) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{
          y: "110%",
          opacity: 0,
        }}
        whileInView={{
          y: "0%",
          opacity: 1,
        }}
        viewport={{
          once,
          amount: 0.2,
        }}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  );
}
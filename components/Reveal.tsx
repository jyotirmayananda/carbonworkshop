"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";

type RevealVariant = "up" | "left" | "right" | "scale";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
};

const VARIANTS = {
  up: { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -42 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 42 }, show: { opacity: 1, x: 0 } },
  scale: {
    hidden: { opacity: 0, y: 22, scale: 0.94 },
    show: { opacity: 1, y: 0, scale: 1 },
  },
} as const;

export default function Reveal({
  children,
  className = "",
  variant = "up",
  delay = 0,
}: RevealProps) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
      variants={VARIANTS[variant]}
      transition={{
        duration: reduceMotion ? 0 : 0.72,
        delay: reduceMotion ? 0 : delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

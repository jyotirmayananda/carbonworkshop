"use client";

import { useSyncExternalStore } from "react";
import { motion } from "motion/react";

type CommonProps = {
  children: React.ReactNode;
  className?: string;
};

type PressableLinkProps = CommonProps & {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

type PressableButtonProps = CommonProps & {
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion() {
  return false;
}

function usePressMotion() {
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  return !reduceMotion;
}

export function PressableLink({
  href,
  className,
  children,
  onClick,
}: PressableLinkProps) {
  const animate = usePressMotion();

  return (
    <motion.a
      href={href}
      className={className}
      onClick={onClick}
      whileHover={animate ? { y: -3, scale: 1.03 } : undefined}
      whileTap={animate ? { scale: 0.98 } : undefined}
      transition={{ type: "spring", stiffness: 380, damping: 24 }}
    >
      {children}
    </motion.a>
  );
}

export function PressableButton({
  className,
  children,
  type = "button",
  disabled,
  onClick,
}: PressableButtonProps) {
  const animate = usePressMotion();

  return (
    <motion.button
      type={type}
      className={className}
      disabled={disabled}
      onClick={onClick}
      whileHover={animate && !disabled ? { y: -3, scale: 1.03 } : undefined}
      whileTap={animate && !disabled ? { scale: 0.98 } : undefined}
      transition={{ type: "spring", stiffness: 380, damping: 24 }}
    >
      {children}
    </motion.button>
  );
}

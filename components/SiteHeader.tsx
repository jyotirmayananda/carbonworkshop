"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { PressableLink } from "@/components/Pressable";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";
import { WORKSHOP } from "@/lib/workshop";

const LINKS = [
  { href: "#reduce", label: "Reduce" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#audience", label: "Who it is for" },
  { href: "#workshop", label: "Workshop" },
] as const;

function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function getScrolled() {
  return window.scrollY > 28;
}

function getServerScrolled() {
  return false;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const solid = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);

  return (
    <header className="cine-header">
      <motion.div
        className={`cine-header-bar${solid || open ? " is-solid" : ""}`}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
      >
        <div className="container-site flex min-h-[4.1rem] items-center justify-between gap-3">
          <Link
            href="#home"
            aria-label={WORKSHOP.name}
            className="flex min-w-0 items-center gap-3"
          >
            <motion.span
              className="cine-mark"
              whileHover={reduceMotion ? undefined : { rotate: -8, scale: 1.06 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
            >
              CC
            </motion.span>
            <span className="font-heading text-sm font-semibold tracking-tight text-ink sm:text-base">
              {WORKSHOP.name}
            </span>
          </Link>
          <nav className="hidden items-center gap-1 text-sm lg:flex">
            {LINKS.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="cine-nav-link"
                initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : 0.08 * index,
                }}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <PressableLink href="#register" className="btn-cine btn-compact">
              Register Now
            </PressableLink>
            <button
              type="button"
              className="cine-menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open ? (
            <motion.nav
              id="mobile-nav"
              className="container-site border-t border-line lg:hidden"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.24 }}
            >
              <div className="flex flex-col gap-3 py-4 text-sm text-ink">
                {LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="cine-nav-link"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}

"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PressableLink } from "@/components/Pressable";
import { formatFee, formatFeeBreakdown, WORKSHOP } from "@/lib/workshop";

type WorkshopPopupProps = {
  open: boolean;
  onClose: () => void;
};

export default function WorkshopPopup({ open, onClose }: WorkshopPopupProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    previousFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocus.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-violet-deep/60 p-0 sm:items-center sm:p-6"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="register-dialog max-h-[94vh] w-full max-w-4xl overflow-hidden sm:max-h-[92vh]"
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
          >
            <div className="dialog-bar flex items-start justify-between gap-4 px-4 py-4 sm:px-6">
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white/75">
                  Workshop details
                </p>
                <h2
                  id={titleId}
                  className="mt-1 font-heading text-2xl font-semibold text-white"
                >
                  {WORKSHOP.name}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="dialog-close"
              >
                Close
              </button>
            </div>

            <div className="max-h-[calc(94vh-5.5rem)] overflow-y-auto p-4 sm:p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <article className="about-note">
                  <h3 className="font-heading text-lg font-semibold text-violet">
                    What you will learn
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    The workshop explains what a carbon credit is, how a project
                    measures a reduction or removal, and why verification matters
                    before a credit can be used. You will also see how businesses,
                    communities, and individual participants can take part.
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    The session covers shared MSME projects such as mangrove
                    restoration, improved cookstoves, and Mahanadi water treatment,
                    plus how those projects can follow Verra and Gold Standard
                    pathways toward net zero.
                  </p>
                  <p className="mt-4 text-sm font-medium text-violet-mid">
                    {WORKSHOP.dateNote}
                  </p>
                </article>

                <div className="image-zoom relative h-48 overflow-hidden">
                  <Image
                    src="/images/bhitarkanika-mangroves.jpg"
                    alt="Mangrove trees along the water in Bhitarkanika, Odisha"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>

                <article className="gradient-panel p-5 text-white">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/80">
                    Registration fee
                  </p>
                  <p className="mt-3 font-heading text-3xl font-semibold">
                    {formatFee()}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/85">
                    {formatFeeBreakdown()}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/85">
                    After you send the form, the registration is saved first. Payment
                    checkout starts only when the fee and payment keys are ready.
                  </p>
                  <PressableLink
                    href="#register"
                    onClick={onClose}
                    className="btn-light pulse-cta mt-5"
                  >
                    Register for the workshop
                  </PressableLink>
                </article>

                <div className="image-zoom relative h-48 overflow-hidden">
                  <Image
                    src="/images/deomali-hills.jpg"
                    alt="Green slopes and ridges of Deomali in Koraput district, Odisha"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

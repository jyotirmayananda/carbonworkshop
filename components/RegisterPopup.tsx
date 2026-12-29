"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import RegisterForm from "@/components/RegisterForm";
import { useRegister } from "@/components/RegisterProvider";
import { formatFee, WORKSHOP } from "@/lib/workshop";

export default function RegisterPopup() {
  const { open, closeRegister } = useRegister();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    previousFocus.current = document.activeElement as HTMLElement | null;
    const firstField = dialogRef.current?.querySelector<HTMLElement>(
      "input[name='name']",
    );
    (firstField ?? closeRef.current)?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRegister();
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
  }, [open, closeRegister]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-violet-deep/30 backdrop-blur-sm p-0 sm:items-center sm:p-6"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeRegister();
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
            <div className="dialog-bar flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-accent">
                Register
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={closeRegister}
                className="dialog-close"
              >
                Close
              </button>
            </div>
            <div className="grid max-h-[calc(94vh-3.25rem)] overflow-y-auto lg:grid-cols-[0.86fr_1.14fr]">
              <aside className="register-aside gradient-panel relative overflow-hidden px-5 py-5 text-ink sm:px-8 sm:py-8">
                <h2
                  id={titleId}
                  className="font-heading text-2xl font-semibold leading-tight lg:text-3xl"
                >
                  Join the workshop
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Share your details and one question. The form is saved first.
                  Checkout starts only after that save.
                </p>
                <div className="mt-4 rounded-lg border border-line bg-white px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">
                    Workshop fee
                  </p>
                  <p className="mt-1 font-heading text-xl font-semibold">
                    {formatFee()}
                  </p>
                </div>
                <ul className="mt-5 hidden space-y-3 text-sm leading-6 text-muted lg:block">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    Saved registration before any checkout step.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {WORKSHOP.dateNote}
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    Bring one question about credits, a cluster, or a local project.
                  </li>
                </ul>
              </aside>

              <div className="bg-white px-5 py-5 sm:px-8 sm:py-8">
                <p className="text-sm text-muted">
                  Name, email, phone, employee ID, and one question are required.
                </p>
                <div className="mt-4">
                  <RegisterForm />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

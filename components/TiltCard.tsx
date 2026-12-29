"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  parallax?: boolean;
  strength?: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function TiltCard({
  children,
  className = "",
  parallax = true,
  strength = 1,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0, lift: 0 });
  const wake = useRef<() => void>(() => {});
  const reduceMotion = useReducedMotion();

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pointer.current = { x: (0.5 - y) * 12, y: (x - 0.5) * 14, lift: 1 };
    wake.current();
  }

  function onLeave() {
    pointer.current = { x: 0, y: 0, lift: 0 };
    wake.current();
  }

  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion) return;
    const anchor = node.parentElement ?? node;

    const current = { scroll: 0, side: 0, px: 0, py: 0, lift: 0 };
    const target = { scroll: 0, side: 0 };
    let frame = 0;
    let visible = false;

    const measure = () => {
      const parent = anchor.getBoundingClientRect();
      const offsetParent = node.offsetParent as HTMLElement | null;
      let top = parent.top;
      let left = parent.left;
      if (offsetParent && node.offsetParent !== node) {
        const base = offsetParent.getBoundingClientRect();
        top = base.top + node.offsetTop;
        left = base.left + node.offsetLeft;
      }
      const height = node.offsetHeight;
      const width = node.offsetWidth;
      const viewH = window.innerHeight || 1;
      const viewW = window.innerWidth || 1;
      const center = top + height / 2;
      target.scroll = parallax
        ? clamp((center - viewH / 2) / (viewH / 2 + height / 2), -1, 1)
        : 0;
      target.side = parallax
        ? clamp((left + width / 2 - viewW / 2) / (viewW / 2), -1, 1)
        : 0;
    };

    const paint = () => {
      const mobile = window.innerWidth < 768 ? 0.6 : 1;
      const power = strength * mobile;
      const s = current.scroll;
      const depth = Math.abs(s);
      const rotateX = -s * 26 * power + current.px;
      const rotateY = -current.side * depth * 22 * power + current.py;
      const rotateZ = current.side * s * 3 * power;
      const z = -depth * 180 * power;
      const y = s * 36 * power - current.lift * 6;
      node.style.transform = `perspective(1000px) translate3d(0, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg)`;
      node.style.setProperty("--photo-shift", `${(-s * 10).toFixed(2)}%`);
      node.style.setProperty("--photo-glare", `${(50 + s * 60).toFixed(1)}%`);
    };

    const tick = () => {
      frame = 0;
      const p = pointer.current;
      const ease = 0.14;
      current.scroll += (target.scroll - current.scroll) * ease;
      current.side += (target.side - current.side) * ease;
      current.px += (p.x - current.px) * ease;
      current.py += (p.y - current.py) * ease;
      current.lift += (p.lift - current.lift) * ease;
      paint();
      const moving =
        Math.abs(target.scroll - current.scroll) > 0.0005 ||
        Math.abs(target.side - current.side) > 0.0005 ||
        Math.abs(p.x - current.px) > 0.01 ||
        Math.abs(p.y - current.py) > 0.01 ||
        Math.abs(p.lift - current.lift) > 0.005;
      if (moving) frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const rect = anchor.getBoundingClientRect();
      const near = rect.bottom > -200 && rect.top < window.innerHeight + 200;
      if (!near && !visible) return;
      measure();
      start();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        measure();
        if (!visible) {
          current.scroll = target.scroll;
          current.side = target.side;
          paint();
        } else {
          start();
        }
      },
      { rootMargin: "200px 0px" },
    );

    measure();
    current.scroll = target.scroll;
    current.side = target.side;
    paint();
    observer.observe(anchor);
    wake.current = start;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wake.current = () => {};
      node.style.removeProperty("transform");
      node.style.removeProperty("--photo-shift");
      node.style.removeProperty("--photo-glare");
    };
  }, [parallax, reduceMotion, strength]);

  return (
    <div
      ref={ref}
      className={`tilt-card photo-depth ${className}`.trim()}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  );
}

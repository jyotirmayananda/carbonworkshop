"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";

export type GalleryItem = {
  title: string;
  image: string;
  alt: string;
  copy: string;
};

type ScrollGallery3DProps = {
  eyebrow: string;
  heading: string;
  items: readonly GalleryItem[];
};

export default function ScrollGallery3D({
  eyebrow,
  heading,
  items,
}: ScrollGallery3DProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage || reduceMotion) return;

    const cards = cardRefs.current.filter((card): card is HTMLElement => Boolean(card));
    const last = cards.length - 1;
    let current = 0;
    let target = 0;
    let frame = 0;

    const measure = () => {
      const rect = track.getBoundingClientRect();
      const sticky = stage.parentElement?.offsetHeight ?? window.innerHeight;
      const travel = Math.max(rect.height - sticky, 1);
      target = Math.min(1, Math.max(0, -rect.top / travel));
    };

    const paint = () => {
      const active = current * last;
      const width = stage.clientWidth;
      const cardWidth = cards[0]?.offsetWidth ?? 320;
      const mobile = window.innerWidth < 768;
      const spacing = mobile ? cardWidth * 0.62 : Math.min(cardWidth * 0.78, width * 0.3);

      cards.forEach((card, index) => {
        const d = index - active;
        const distance = Math.abs(d);
        const x = d * spacing;
        const z = -Math.min(distance, 3) * (mobile ? 150 : 230);
        const y = Math.sin(d * 0.9) * (mobile ? 10 : 22);
        const rotateY = Math.max(-62, Math.min(62, -d * 34));
        const rotateX = 6 - Math.min(distance, 2) * 3;
        const rotateZ = d * -2.5;
        card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg)`;
        card.style.opacity = Math.max(0, 1 - Math.max(0, distance - 1.6) * 0.7).toFixed(3);
        card.style.zIndex = String(100 - Math.round(distance * 10));
        const shift = Math.max(-8, Math.min(8, -d * 6));
        card.style.setProperty("--gallery-shift", `${shift.toFixed(2)}%`);
        card.style.setProperty("--gallery-focus", Math.max(0, 1 - distance).toFixed(3));
      });

      if (counterRef.current) {
        counterRef.current.textContent = String(Math.round(active) + 1).padStart(2, "0");
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(current, 0.04).toFixed(3)})`;
      }
    };

    const tick = () => {
      frame = 0;
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.0004) current = target;
      paint();
      if (current !== target) frame = window.requestAnimationFrame(tick);
    };

    const onResize = () => {
      measure();
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      measure();
      if (target !== current && !frame) frame = window.requestAnimationFrame(tick);
    };

    measure();
    current = target;
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cards.forEach((card) => card.removeAttribute("style"));
    };
  }, [reduceMotion]);

  return (
    <div
      ref={trackRef}
      className="gallery-track"
      style={{ "--gallery-count": items.length } as React.CSSProperties}
    >
      <div className="gallery-sticky">
        <div className="container-site flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow gallery-eyebrow">{eyebrow}</p>
            <h3 className="mt-2 font-heading text-2xl font-semibold text-white sm:text-3xl">
              {heading}
            </h3>
          </div>
          <p className="gallery-counter font-heading text-sm font-semibold text-white/80">
            <span ref={counterRef}>01</span> / {String(items.length).padStart(2, "0")}
          </p>
        </div>

        <div ref={stageRef} className="gallery-stage">
          {items.map((item, index) => (
            <article
              key={item.title}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className="gallery-card"
            >
              <div className="gallery-photo">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 80vw, 480px"
                  className="object-cover"
                />
              </div>
              <div className="gallery-caption">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/75">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h4 className="mt-1 font-heading text-xl font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-1 text-sm leading-6 text-white/85">{item.copy}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="container-site gallery-progress" aria-hidden="true">
          <span ref={barRef} />
        </div>
      </div>
    </div>
  );
}

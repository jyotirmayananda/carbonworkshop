"use client";

import { useState } from "react";
import Image from "next/image";
import { PressableButton, PressableLink } from "@/components/Pressable";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import WorkshopPopup from "@/components/WorkshopPopup";

export default function WorkshopSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="workshop" className="workshop-band gradient-panel scroll-mt-24 text-white">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal variant="left">
          <article className="flex min-h-[22rem] flex-col justify-between px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
            <div>
              <p className="eyebrow text-white/80">Featured workshop</p>
              <h2 className="mt-3 max-w-xl font-heading text-3xl font-semibold sm:text-4xl">
                Carbon Credit Workshop
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/85">
                This session is a practical introduction to carbon credits. It
                explains the language of credits, how a project is measured, and
                how a shared programme can help MSMEs move toward net zero.
                Date and venue are confirmed after registration.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PressableLink href="#register" className="btn-light pulse-cta">
                Register Now
              </PressableLink>
              <PressableButton
                onClick={() => setOpen(true)}
                className="btn-ghost border-white/20 bg-white/10 text-white hover:border-white hover:text-white"
              >
                View workshop details
              </PressableButton>
            </div>
          </article>
        </Reveal>
        <div className="workshop-media">
          <Reveal variant="right" delay={80} className="h-full">
            <TiltCard className="h-full photo-frame" strength={0.7}>
              <div className="image-zoom relative h-56 lg:h-full">
                <Image
                  src="/images/simlipal-forest.jpg"
                  alt="Tall trees in the forest near Chahala, Simlipal, Odisha"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </TiltCard>
          </Reveal>
          <div className="grid h-full grid-cols-2">
            <Reveal variant="scale" delay={140} className="h-full">
              <TiltCard strength={0.7}>
                <div className="image-zoom relative h-40 lg:h-full">
                  <Image
                    src="/images/bhitarkanika-mangroves.jpg"
                    alt="Mangrove trees along the water in Bhitarkanika, Odisha"
                    fill
                    sizes="(max-width: 1024px) 50vw, 24vw"
                    className="object-cover"
                  />
                </div>
              </TiltCard>
            </Reveal>
            <Reveal variant="scale" delay={200} className="h-full">
              <TiltCard strength={0.7}>
                <div className="image-zoom relative h-40 lg:h-full">
                  <Image
                    src="/images/deomali-hills.jpg"
                    alt="Green slopes and ridges of Deomali in Koraput district, Odisha"
                    fill
                    sizes="(max-width: 1024px) 50vw, 24vw"
                    className="object-cover"
                  />
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>
      <WorkshopPopup open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

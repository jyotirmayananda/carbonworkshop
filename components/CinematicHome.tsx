"use client";

import Image from "next/image";
import { motion } from "motion/react";
import CarbonClips from "@/components/CarbonClips";
import { PressableLink } from "@/components/Pressable";
import Reveal from "@/components/Reveal";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";
import { formatFee, WORKSHOP } from "@/lib/workshop";

const STEPS = [
  {
    kicker: "01",
    title: "A measured result",
    copy: "A carbon credit stands for one tonne of carbon dioxide equivalent that a project reduced or removed. The workshop explains that idea in plain language.",
  },
  {
    kicker: "02",
    title: "Project measurement",
    copy: "A project sets a baseline, measures the result, and keeps watching the work over time. A general green claim is not the same as a measured credit.",
  },
  {
    kicker: "03",
    title: "An independent check",
    copy: "An independent review checks the measured result before a credit can be issued. The session walks through why that check matters.",
  },
] as const;

const AUDIENCE = [
  {
    title: "Businesses and MSME clusters",
    copy: "Learn how a shared programme can be planned, measured, and reviewed before anyone treats a credit as ready to use.",
  },
  {
    title: "Communities and local groups",
    copy: "See how planting, restoration, and other local work can sit inside a project that is measured over time.",
  },
  {
    title: "Participants with one question",
    copy: "Bring a question about credits, a cluster, or a local project. Registration keeps that question with your details.",
  },
] as const;

const PROJECTS = [
  {
    title: "Planting",
    image: "/images/community-planting.jpg",
    alt: "Hands planting a young seedling in soil in daylight",
    copy: "New plants store carbon as they grow.",
  },
  {
    title: "Mangroves",
    image: "/images/mangroves.jpg",
    alt: "Mangrove forest and turquoise water in daylight",
    copy: "Coastal restoration protects land and stores carbon.",
  },
  {
    title: "Wind power",
    image: "/images/wind-field.jpg",
    alt: "Wind turbines on open land under a blue sky",
    copy: "Cleaner power reduces fossil-fuel use.",
  },
  {
    title: "Shared projects",
    image: "/images/wind-hills.jpg",
    alt: "Wind turbines on a green hillside under a bright sky",
    copy: "A cluster of firms can share one measured project.",
  },
] as const;

const COVERED = [
  "What a carbon credit represents",
  "How a project baseline and result are measured",
  "Why an independent check comes before a credit is issued",
  "How shared MSME and community projects can be planned",
] as const;

function PhotoFill({
  src,
  alt,
  preload = false,
}: {
  src: string;
  alt: string;
  preload?: boolean;
}) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <div className="cine-media">
      <motion.div
        className="cine-media-drift"
        initial={false}
        animate={
          reduceMotion
            ? { scale: 1.04, x: 0 }
            : { scale: [1.04, 1.1, 1.04], x: [0, -12, 0] }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 18, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <Image
          src={src}
          alt={alt}
          fill
          preload={preload}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

const HERO_STAGGER = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
};

export default function CinematicHome() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <div>
      <section id="home" className="cine-hero scroll-mt-0">
        <PhotoFill
          src="/images/hero-valley.jpg"
          alt="Sunlit green alpine valley with forest and mountains under a blue sky"
          preload
        />
        <div className="cine-shade" />
        <div className="cine-hero-copy">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            variants={HERO_STAGGER}
          >
            <motion.p className="cine-kicker" variants={HERO_ITEM}>
              {WORKSHOP.name}
            </motion.p>
            <motion.h1 className="cine-title" variants={HERO_ITEM}>
              {WORKSHOP.name}
            </motion.h1>
            <motion.p className="cine-lead" variants={HERO_ITEM}>
              {WORKSHOP.supportingHeadline}
            </motion.p>
            <motion.p className="cine-body" variants={HERO_ITEM}>
              A practical session for businesses, communities, and participants
              who want clear carbon-credit knowledge. You will see what a credit
              represents, how a project is measured, and why a check comes
              before a credit can be used.
            </motion.p>
            <motion.div className="cine-actions" variants={HERO_ITEM}>
              <PressableLink href="#register" className="btn-cine">
                Register Now
              </PressableLink>
              <PressableLink href="#how-it-works" className="btn-cine-ghost">
                How it works
              </PressableLink>
            </motion.div>
          </motion.div>
          <motion.div
            className="cine-facts"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.45 }}
          >
            <div>
              <p className="cine-kicker">Workshop fee</p>
              <p className="cine-fact-value">{formatFee()}</p>
            </div>
            <div>
              <p className="cine-kicker">Date and venue</p>
              <p className="cine-fact-copy">{WORKSHOP.dateNote}</p>
            </div>
            <div>
              <p className="cine-kicker">Registration</p>
              <p className="cine-fact-copy">
                Your details are saved first. Checkout starts only after that
                save.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="climate" className="cine-chapter scroll-mt-0">
        <PhotoFill
          src="/images/forest.jpg"
          alt="Sunlit green forest in daylight"
        />
        <div className="cine-shade" />
        <div className="cine-chapter-copy">
          <Reveal>
            <p className="cine-kicker">Climate pressure</p>
            <h2 className="cine-heading">Warming is already shaping the land</h2>
            <p className="cine-lead">
              Heat-trapping gases keep building in the air. Weather, water, and
              livelihoods feel that pressure. This workshop does not stop that
              process on its own. It gives people a clear way to understand
              measured climate work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cine-panel scroll-mt-0">
        <div className="cine-panel-inner cine-split">
          <Reveal>
            <div className="cine-photo">
              <Image
                src="/images/river.jpg"
                alt="Sunlit river flowing through a green forest"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="cine-kicker">Measured work</p>
            <h2 className="cine-heading">A project is more than a green claim</h2>
            <p className="cine-body">
              Shared climate work needs a baseline, a measured result, and a
              record that can be checked. The session walks through that path
              without treating a general environmental statement as a credit.
            </p>
          </Reveal>
        </div>
      </section>

      <CarbonClips />

      <section className="cine-chapter scroll-mt-0">
        <PhotoFill
          src="/images/green-hills.jpg"
          alt="Rolling green hills under a bright daytime sky"
        />
        <div className="cine-shade" />
        <div className="cine-chapter-copy">
          <Reveal>
            <p className="cine-kicker">The workshop</p>
            <h2 className="cine-heading">Learn how carbon credits work</h2>
            <p className="cine-lead">
              The session is a practical introduction for people who want to
              follow a project from the first measurement to an independent
              check.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="how-it-works" className="cine-panel scroll-mt-0">
        <div className="cine-panel-inner">
          <Reveal>
            <p className="cine-kicker">How it works</p>
            <h2 className="cine-heading">Three steps behind a carbon credit</h2>
            <p className="cine-body">
              The workshop follows the path from a measured result to an
              independent check. Each step is explained without treating a
              general green claim as a credit.
            </p>
          </Reveal>
          <div className="cine-grid cine-grid-3">
            {STEPS.map((step, index) => (
              <Reveal key={step.kicker} delay={index * 90} variant="scale">
                <article className="cine-card">
                  <p className="cine-kicker">{step.kicker}</p>
                  <h3 className="cine-card-title">{step.title}</h3>
                  <p className="cine-card-copy">{step.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="audience" className="cine-panel scroll-mt-0">
        <div className="cine-panel-inner">
          <Reveal>
            <p className="cine-kicker">Who it is for</p>
            <h2 className="cine-heading">A clear introduction to the subject</h2>
            <p className="cine-body">
              The session is for people who want to understand carbon credits
              and shared climate projects.
            </p>
          </Reveal>
          <div className="cine-grid cine-grid-3">
            {AUDIENCE.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className="cine-card">
                  <h3 className="cine-card-title">{item.title}</h3>
                  <p className="cine-card-copy">{item.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <ul className="cine-covered">
            {COVERED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="workshop" className="cine-panel scroll-mt-0">
        <div className="cine-panel-inner">
          <Reveal>
            <p className="cine-kicker">Workshop</p>
            <h2 className="cine-heading">Shared projects in the landscape</h2>
            <p className="cine-body">
              Planting, mangrove restoration, wind power, and shared MSME work
              each reduce carbon use in a practical way. The workshop shows how
              those projects can be planned, measured, and reviewed.
            </p>
          </Reveal>
          <div className="cine-grid cine-grid-4">
            {PROJECTS.map((project, index) => (
              <Reveal key={project.title} delay={index * 80} variant="scale">
                <article className="cine-project">
                  <div className="cine-project-media">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="cine-project-copy">
                    <h3 className="cine-card-title">{project.title}</h3>
                    <p className="cine-card-copy">{project.copy}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="register" className="cine-close scroll-mt-0">
        <PhotoFill
          src="/images/wind-hills.jpg"
          alt="Wind turbines on a green hillside under a bright sky"
        />
        <div className="cine-shade" />
        <div className="cine-close-copy">
          <Reveal>
            <p className="cine-kicker">Register</p>
            <h2 className="cine-heading">Leave a place at the table</h2>
            <p className="cine-lead">
              Send your name, email, phone, employee ID, organisation, city,
              and one question. The registration is saved first. Checkout
              starts only after that save, and only when payment is configured.
            </p>
            <div className="cine-actions">
              <PressableLink href="#register" className="btn-cine">
                Register for the workshop
              </PressableLink>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

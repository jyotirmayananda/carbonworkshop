"use client";

import Image from "next/image";
import { motion } from "motion/react";
import CarbonClips from "@/components/CarbonClips";
import { PressableLink } from "@/components/Pressable";
import Reveal from "@/components/Reveal";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";
import type { StoryViewCounts } from "@/lib/stories";
import { formatFee, formatFeeBreakdown, WORKSHOP } from "@/lib/workshop";

const STEPS = [
  {
    kicker: "01",
    title: "Set a baseline",
    copy: "The project estimates what emissions or carbon storage would have looked like without it. That estimate becomes the point of comparison.",
  },
  {
    kicker: "02",
    title: "Measure and monitor",
    copy: "Data is collected over time, such as tree growth or electricity generated, and compared with the baseline using an approved method.",
  },
  {
    kicker: "03",
    title: "Verify and issue",
    copy: "An independent auditor checks the reported results. Once they are approved, credits are issued and recorded in a registry.",
  },
] as const;

const AUDIENCE = [
  {
    title: "Businesses and MSME clusters",
    copy: "Explore how companies can join forces, pool their resources, and share the cost of taking part in a carbon project.",
  },
  {
    title: "Communities and local groups",
    copy: "Discover how caring for local land and ecosystems can attract outside support and create lasting value for residents.",
  },
  {
    title: "Curious individuals",
    copy: "Build a solid grounding in the subject, whether you are a student, a professional, or simply want to know more.",
  },
] as const;

const PROJECTS = [
  {
    title: "Forests",
    image: "/images/simlipal-forest.jpg",
    alt: "Tall trees in the forest near Chahala, Simlipal, Odisha",
    copy: "Growing trees absorb carbon dioxide and store it in wood, roots, and soil.",
  },
  {
    title: "Mangroves",
    image: "/images/bhitarkanika-mangroves.jpg",
    alt: "Mangrove trees along the water in Bhitarkanika, Odisha",
    copy: "Restored coastal forests lock carbon into waterlogged ground and shelter shorelines.",
  },
  {
    title: "Small hydro",
    image: "/images/baitarani-hydro.jpg",
    alt: "Small hydro project on the Baitarani river at Singhanali, Kendujhar, Odisha",
    copy: "Flowing water can supply electricity that displaces power from fossil fuels.",
  },
  {
    title: "Solar power",
    image: "/images/bhubaneswar-solar-panels.jpg",
    alt: "Solar panels on a building at an energy park in Bhubaneswar, Odisha",
    copy: "Panels turn sunlight into electricity without burning fuel.",
  },
] as const;

const COVERED = [
  "Reduction or removal: preventing emissions versus pulling carbon out of the air",
  "Additionality: whether the benefit would have happened anyway",
  "Permanence: how long the stored carbon is likely to stay put",
  "Double counting: making sure only one party claims each credit",
] as const;

function PhotoFill({
  src,
  alt,
  preload = false,
  imageClassName = "object-cover",
}: {
  src: string;
  alt: string;
  preload?: boolean;
  imageClassName?: string;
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
          className={imageClassName}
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

export default function CinematicHome({
  storyViews,
}: {
  storyViews: StoryViewCounts;
}) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <div>
      <section id="home" className="cine-hero scroll-mt-0">
        <PhotoFill
          src="/images/deomali-hills.jpg"
          alt="Green slopes and ridges of Deomali in Koraput district, Odisha"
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
              Climate education
            </motion.p>
            <motion.h1 className="cine-title" variants={HERO_ITEM}>
              {WORKSHOP.name}
            </motion.h1>
            <motion.p className="cine-lead" variants={HERO_ITEM}>
              {WORKSHOP.supportingHeadline}
            </motion.p>
            <motion.p className="cine-body" variants={HERO_ITEM}>
              Understand where credits come from, what makes one trustworthy, and
              how smaller organisations can take part.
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
              <p className="cine-fact-copy">{formatFeeBreakdown()}</p>
            </div>
            <div>
              <p className="cine-kicker">Date and venue</p>
              <p className="cine-fact-copy">{WORKSHOP.dateNote}</p>
            </div>
            <div>
              <p className="cine-kicker">Open to</p>
              <p className="cine-fact-copy">
                Businesses, local groups, and curious learners.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="climate" className="cine-chapter scroll-mt-0">
        <PhotoFill
          src="/images/gudguda-forest.jpg"
          alt="Sunlit forest at Gudguda in Sambalpur district, Odisha"
        />
        <div className="cine-shade" />
        <div className="cine-chapter-copy">
          <Reveal>
            <p className="cine-kicker">Climate pressure</p>
            <h2 className="cine-heading">Warming is already shaping the land</h2>
            <p className="cine-lead">
              Heat-trapping gases keep building in the air. Weather, water, and
              livelihoods feel that pressure. Cutting emissions now helps limit how far temperatures rise.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cine-panel scroll-mt-0">
        <div className="cine-panel-inner cine-split">
          <Reveal>
            <div className="cine-photo">
              <Image
                src="/images/palpala-river.jpg"
                alt="Palpala river flowing through forest near Lulung in Simlipal, Odisha"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="cine-kicker">The purpose</p>
            <h2 className="cine-heading">Why carbon credits exist</h2>
            <p className="cine-body">
              Selling credits gives climate projects another source of income. For
              buyers, credits are a way to support emission cuts or carbon removal
              beyond their own operations.
            </p>
          </Reveal>
        </div>
      </section>

      <CarbonClips initialViews={storyViews} />

      <section className="cine-chapter scroll-mt-0">
        <PhotoFill
          src="/images/koraput-deomali-view.jpg"
          alt="View from the Deomali hilltop across the Koraput hills, Odisha"
        />
        <div className="cine-shade" />
        <div className="cine-chapter-copy">
          <Reveal>
            <p className="cine-kicker">The goal</p>
            <h2 className="cine-heading">From confusion to confidence</h2>
            <p className="cine-lead">
              Carbon markets can feel full of jargon. The aim is to help you read a
              climate claim with a critical eye and know which questions to ask.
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
              One carbon credit represents one tonne of carbon dioxide equivalent
              that has been reduced or removed. Here is how that tonne becomes a
              credit.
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
            <h2 className="cine-heading">Something for every participant</h2>
            <p className="cine-body">
              Whatever brings you here, these are some of the key ideas behind a
              credible project.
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
            <p className="cine-kicker">Examples</p>
            <h2 className="cine-heading">Where credits can come from</h2>
            <p className="cine-body">
              Some projects store carbon in nature, while others prevent emissions
              at the source. Whether a given project qualifies depends on the rules
              of its crediting programme.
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
          src="/images/deomali-ridges.jpg"
          alt="Ridges of Deomali and the Koraput hills under a clear blue sky"
          imageClassName="object-cover object-[center_35%]"
        />
        <div className="cine-shade" />
        <div className="cine-close-copy">
          <Reveal>
            <p className="cine-kicker">Register</p>
            <h2 className="cine-heading">Ready to take the next step?</h2>
            <p className="cine-lead">
              Reserve your seat and start making sense of carbon credits.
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

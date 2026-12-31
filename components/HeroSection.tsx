"use client";

import Image from "next/image";
import { PressableLink } from "@/components/Pressable";
import { formatFee, formatFeeBreakdown, WORKSHOP } from "@/lib/workshop";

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
    title: "Forests",
    image: "/images/simlipal-forest.jpg",
    alt: "Tall trees in the forest near Chahala, Simlipal, Odisha",
    copy: "New plants store carbon as they grow.",
  },
  {
    title: "Mangroves",
    image: "/images/bhitarkanika-mangroves.jpg",
    alt: "Mangrove trees along the water in Bhitarkanika, Odisha",
    copy: "Coastal restoration protects land and stores carbon.",
  },
  {
    title: "Small hydro",
    image: "/images/baitarani-hydro.jpg",
    alt: "Small hydro project on the Baitarani river at Singhanali, Kendujhar, Odisha",
    copy: "Cleaner power reduces fossil-fuel use.",
  },
  {
    title: "Shared projects",
    image: "/images/deomali-hills.jpg",
    alt: "Green slopes and ridges of Deomali in Koraput district, Odisha",
    copy: "A cluster of firms can share one measured project.",
  },
] as const;

const COVERED = [
  "What a carbon credit represents",
  "How a project baseline and result are measured",
  "Why an independent check comes before a credit is issued",
  "How shared MSME and community projects can be planned",
] as const;

export default function HeroSection() {
  return (
    <div className="room-journey">
      <section id="home" className="room-panel room-panel-hero scroll-mt-24">
        <div className="room-hero">
          <div className="room-copy room-copy-hero">
            <p className="room-kicker">{WORKSHOP.name}</p>
            <h1 className="room-title">{WORKSHOP.name}</h1>
            <p className="room-lead">{WORKSHOP.supportingHeadline}</p>
            <p className="room-body room-body-hero">
              A practical session for businesses, communities, and participants
              who want clear carbon-credit knowledge. You will see what a credit
              represents, how a project is measured, and why a check comes
              before a credit can be used.
            </p>
            <div className="room-actions">
              <PressableLink href="#register" className="btn-room">
                Register Now
              </PressableLink>
              <PressableLink href="#how-it-works" className="btn-room-ghost">
                How it works
              </PressableLink>
            </div>
          </div>
          <aside className="room-facts">
            <div>
              <p className="room-kicker">Workshop fee</p>
              <p className="room-fact-value">{formatFee()}</p>
              <p className="room-fact-copy">{formatFeeBreakdown()}</p>
            </div>
            <div>
              <p className="room-kicker">Date and venue</p>
              <p className="room-fact-copy">{WORKSHOP.dateNote}</p>
            </div>
            <div>
              <p className="room-kicker">Registration</p>
              <p className="room-fact-copy">
                Your details are saved first. Checkout starts only after that
                save.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section id="how-it-works" className="room-panel room-panel-content scroll-mt-24">
        <div className="room-board">
          <p className="room-kicker">How it works</p>
          <h2 className="room-heading">Three steps behind a carbon credit</h2>
          <p className="room-lead">
            The workshop follows the path from a measured result to an
            independent check. Each step is explained without treating a general
            green claim as a credit.
          </p>
          <div className="room-grid room-grid-3">
            {STEPS.map((step) => (
              <article key={step.kicker} className="room-card">
                <p className="room-kicker">{step.kicker}</p>
                <h3 className="room-card-title">{step.title}</h3>
                <p className="room-card-copy">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="audience" className="room-panel room-panel-content scroll-mt-24">
        <div className="room-board">
          <p className="room-kicker">Who it is for</p>
          <h2 className="room-heading">A clear introduction to the subject</h2>
          <p className="room-lead">
            The session is for people who want to understand carbon credits and
            shared climate projects.
          </p>
          <div className="room-grid room-grid-3">
            {AUDIENCE.map((item) => (
              <article key={item.title} className="room-card">
                <h3 className="room-card-title">{item.title}</h3>
                <p className="room-card-copy">{item.copy}</p>
              </article>
            ))}
          </div>
          <ul className="room-covered">
            {COVERED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="workshop" className="room-panel room-panel-content scroll-mt-24">
        <div className="room-board">
          <p className="room-kicker">Workshop</p>
          <h2 className="room-heading">Shared projects on the wall</h2>
          <p className="room-lead">
            Planting, mangrove restoration, wind power, and shared MSME work
            each reduce carbon use in a practical way. The workshop shows how
            those projects can be planned, measured, and reviewed.
          </p>
          <div className="room-grid room-grid-4">
            {PROJECTS.map((project) => (
              <article key={project.title} className="room-project">
                <div className="room-project-media">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="room-project-copy">
                  <h3 className="room-card-title">{project.title}</h3>
                  <p className="room-card-copy">{project.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="register" className="room-panel room-panel-end scroll-mt-24">
        <div className="room-board room-board-register">
          <div>
            <p className="room-kicker">Register</p>
            <h2 className="room-heading">Leave a place at the table</h2>
            <p className="room-lead">
              Send your name, email, phone, organisation, city, and one
              question. The registration is saved first. Checkout starts only
              after that save, and only when payment is configured.
            </p>
          </div>
          <div className="room-actions">
            <PressableLink href="#register" className="btn-room">
              Register for the workshop
            </PressableLink>
          </div>
        </div>
      </section>
    </div>
  );
}

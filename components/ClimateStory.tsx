import Image from "next/image";
import Reveal from "@/components/Reveal";
import ScrollGallery3D from "@/components/ScrollGallery3D";
import TiltCard from "@/components/TiltCard";

const STORIES = [
  {
    kicker: "01",
    title: "The world is moving toward warming",
    image: "/images/gudguda-forest.jpg",
    alt: "Sunlit forest at Gudguda in Sambalpur district, Odisha",
    copy: "Heat-trapping gases keep building in the air. Without measured action, climate pressure keeps rising for businesses, communities, and the places people depend on.",
  },
  {
    kicker: "02",
    title: "This workshop is a brake on that path",
    image: "/images/palpala-river.jpg",
    alt: "Palpala river flowing through forest near Lulung in Simlipal, Odisha",
    copy: "The session explains how a project is measured, checked, and recorded. That knowledge helps people slow carbon-heavy choices and take part in shared climate work.",
  },
  {
    kicker: "03",
    title: "Small effects add up",
    image: "/images/simlipal-forest.jpg",
    alt: "Tall trees in the forest near Chahala, Simlipal, Odisha",
    copy: "Planting, mangrove restoration, cleaner cooking, wind power, and shared MSME projects each cut carbon use in a practical way. Together they support a clearer path toward lower emissions.",
  },
] as const;

const EFFECTS = [
  {
    title: "Forests",
    image: "/images/deomali-hills.jpg",
    alt: "Green slopes and ridges of Deomali in Koraput district, Odisha",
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
    image: "/images/koraput-deomali-view.jpg",
    alt: "View from the Deomali hilltop across the Koraput hills, Odisha",
    copy: "A cluster of firms can share one measured project.",
  },
  {
    title: "Water projects",
    image: "/images/palpala-river.jpg",
    alt: "Palpala river flowing through forest near Lulung in Simlipal, Odisha",
    copy: "Water treatment work can sit inside a measured project.",
  },
  {
    title: "Measured results",
    image: "/images/deomali-ridges.jpg",
    alt: "Ridges of Deomali and the Koraput hills under a clear blue sky",
    copy: "Monitoring shows how much carbon a project reduces.",
  },
] as const;

export default function ClimateStory() {
  return (
    <section id="climate-story" className="section-band section-wash climate-story scroll-mt-24">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Climate story</p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold text-violet sm:text-4xl">
            The world is moving toward warming
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Global warming is already shaping weather, water, and livelihoods.
            This workshop does not stop that process on its own. It gives people
            a practical brake: understand carbon credits, measure a result, and
            see how small actions reduce carbon use.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {STORIES.map((story, index) => (
            <Reveal key={story.title} delay={index * 90}>
              <TiltCard>
                <article className="story-card">
                  <div className="image-zoom relative h-48 overflow-hidden">
                    <Image
                      src={story.image}
                      alt={story.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="audience-index">{story.kicker}</p>
                    <h3 className="mt-3 font-heading text-xl font-semibold text-violet">
                      {story.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">{story.copy}</p>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

      </div>
      <ScrollGallery3D
        eyebrow="Small carbon-saving effects"
        heading="Practical steps that reduce carbon use"
        items={EFFECTS}
      />
    </section>
  );
}

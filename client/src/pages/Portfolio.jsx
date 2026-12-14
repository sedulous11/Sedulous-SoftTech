import { useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import Container from "../components/Container";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import CaseTile from "../components/CaseTile";
import PageBook from "../components/PageBook";
import { ScreensArt } from "../components/art/LineArt";
import { Phone } from "../components/Devices";
import { projects } from "../data/site";
import Seo from "../components/Seo";
import Counter from "../components/Counter";
import WorkGallery from "../components/WorkGallery";
import Testimonials from "../components/Testimonials";
import Awards from "../components/Awards";
import { testimonials, awards } from "../data/extra";
import { Reveal } from "../components/Reveal";

const filters = ["All", ...new Set(projects.map((p) => p.category))];
const count = (f) => (f === "All" ? projects.length : projects.filter((p) => p.category === f).length);

/* Facts worked out from the project list itself, so they stay true as projects are added */
const facts = [
  { value: String(projects.length), label: "Systems shipped and in daily use" },
  { value: String(filters.length - 1), label: "Sectors: " + filters.slice(1).join(", ") },
  { value: String(projects.filter((p) => p.tags.includes("Android")).length), label: "Come with an Android app for field staff" },
  { value: String(projects.filter((p) => p.category === "Railways").length), label: "Built for Indian Railways divisions" },
];

function WorkFacts() {
  return (
    <section aria-label="Our work in numbers" className="border-b border-line bg-night-2">
      <Container>
        <ul className="grid grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal
              as="li"
              key={f.label}
              delay={i * 0.1}
              className={`flex items-center gap-4 py-7 sm:py-9 ${i % 2 ? "pl-5 sm:pl-8" : "pr-5 sm:pr-8"} ${i ? "lg:border-l lg:border-line lg:pl-8" : ""} ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <Counter value={f.value} className="font-display text-[2.6rem] font-semibold leading-none text-brand-deep sm:text-[3.2rem]" />
              <span className="text-[13.5px] font-medium leading-snug text-slate sm:text-[14.5px]">{f.label}</span>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* Header panel: a fan of real app screens */
function ScreenFan() {
  const reduce = useReducedMotion();
  const shots = [projects[1].screens[0], projects[3].screens[0], projects[4].screens[0]];
  const pose = [
    { rotate: -12, x: -100, y: 26 },
    { rotate: 0, x: 0, y: 0 },
    { rotate: 12, x: 100, y: 26 },
  ];
  return (
    <div className="relative mx-auto h-[330px] w-full max-w-[400px]">
      <div aria-hidden="true" className="absolute inset-[15%] rounded-full bg-brand/35 blur-3xl" />
      {shots.map((src, i) => (
        <motion.div
          key={src}
          className={`absolute left-1/2 top-0 w-[140px] -ml-[70px] ${i === 1 ? "z-10" : ""}`}
          initial={reduce ? false : { rotate: 0, x: 0, y: 40, opacity: 0 }}
          animate={{ ...pose[i], opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <Phone src={src} alt="" />
        </motion.div>
      ))}
    </div>
  );
}

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <Seo title={"Our work"} description={"Apps and systems we have built for railway divisions, clinics and workforce teams — PRIC, SAC, SMPC, CrossCheck and biometric attendance."} image={"/photos/office.webp"} />
      <PageHeader image="/photos/office.webp"
        crumbs={[{ label: "Work" }]}
        title="Work that's in daily use"
        intro="Apps and systems we've designed and shipped for railway divisions, clinics and workforce teams."
        aside={<ScreenFan />}
      />
      <WorkFacts />
      <section className="py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-end gap-8 md:grid-cols-[1fr_280px]">
            <SectionHeading kicker="Case studies" title="Filter by sector" />
            <ScreensArt className="hidden max-w-[280px] md:block" />
          </div>
          <div className="mt-8">
            <LayoutGroup>
              <div role="group" aria-label="Filter projects by sector" className="inline-flex flex-wrap gap-1.5 rounded-[22px] border border-line bg-panel p-1.5 sm:rounded-full shadow-[0_10px_30px_-18px_rgba(21,21,21,.35)]">
                {filters.map((f) => {
                  const on = filter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setFilter(f)}
                      className={`relative rounded-full px-4 py-2 text-[14.5px] font-semibold transition-colors sm:px-5 ${on ? "text-white" : "text-slate hover:text-ink"}`}
                    >
                      {on && (
                        <motion.span
                          layoutId="work-filter"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-[linear-gradient(145deg,#2a6ae6_0%,#0f47b8_100%)] shadow-[0_8px_20px_-8px_rgba(22,88,216,.9)]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative inline-flex items-center gap-2">
                        {f}
                        <span className={`rounded-full px-1.5 text-[11.5px] font-bold ${on ? "bg-white/25" : "bg-night-2 text-slate"}`}>{count(f)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>

          <div className="mt-12">
            <PageBook
              key={filter}
              label="Projects"
              items={shown}
              getKey={(p) => p.slug}
              render={(p) => <CaseTile project={p} />}
            />
          </div>
        </Container>
      </section>
      {/* interactive gallery of real screens and devices */}
      <section className="border-t border-line py-16 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading kicker="Project gallery" title="Inside the apps we've shipped" intro="Real screens and devices from our projects. Point at one to look closer, or filter by type." />
          <div className="mt-10 sm:mt-12">
            <WorkGallery />
          </div>
        </Container>
      </section>
      {/* client testimonials (also on About) */}
      <Testimonials items={testimonials} kicker="Client testimonials" title="Clients on working with us" />
      {/* awards, certifications and partnerships: appears once real entries are added in data/extra.js */}
      <Awards items={awards} />
      {/* call to action: the footer card */}
    </>
  );
}

export default Portfolio;

import { useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import Container from "../components/Container";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import CaseTile from "../components/CaseTile";
import PageBook from "../components/PageBook";
import Testimonials from "../components/Testimonials";
import { testimonials } from "../data/extra";
import { ScreensArt } from "../components/art/LineArt";
import { Phone } from "../components/Devices";
import { projects } from "../data/site";
import Seo from "../components/Seo";

const filters = ["All", ...new Set(projects.map((p) => p.category))];
const count = (f) => (f === "All" ? projects.length : projects.filter((p) => p.category === f).length);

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
      <section className="py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-end gap-8 md:grid-cols-[1fr_280px]">
            <SectionHeading kicker="Case studies" title="Filter by sector" />
            <ScreensArt className="hidden max-w-[280px] md:block" />
          </div>
          <div className="mt-8">
            <LayoutGroup>
              <div role="group" aria-label="Filter projects by sector" className="inline-flex flex-wrap gap-1.5 rounded-[22px] border border-line bg-panel p-1.5 sm:rounded-full shadow-[0_10px_30px_-18px_rgba(10,26,47,.35)]">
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
                          className="absolute inset-0 rounded-full bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] shadow-[0_8px_20px_-8px_rgba(18,176,230,.9)]"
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
      {/* client testimonials (shows once real quotes are added in data/extra.js) */}
      <Testimonials items={testimonials} kicker="Client testimonials" title="What our clients say" />
      {/* call to action: the footer card */}
    </>
  );
}

export default Portfolio;

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { LuArrowDown, LuArrowRight } from "react-icons/lu";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import { AndroidPhone } from "../../components/RealDevices";
import { projects } from "../../data/site";

/*
  "Innovation, engineered by Sedulous" — pinned scroll story.
  On large screens the section pins while you scroll: the phone stays in the
  middle and each project takes over in turn (text, screen and facts change).
  Below lg it becomes a simple stacked list. Colours follow the theme tokens,
  so it is chalk white in light mode and navy in dark mode.
*/

const ease = [0.22, 1, 0.36, 1];
const STEP_VH = 80;
const INTRO = "A few of the apps and systems we have built for railways, healthcare and workforce teams."; // scroll distance given to each project

function CaseLink({ p }) {
  return (
    <Link
      to={`/portfolio/${p.slug}`}
      className="group inline-flex items-center gap-3 rounded-xl bg-brand px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-brand-2"
    >
      View case study
      <span className="grid size-7 place-items-center rounded-lg bg-white/20 transition group-hover:translate-x-0.5">
        <LuArrowRight aria-hidden="true" className="size-4" />
      </span>
    </Link>
  );
}

function Facts({ p }) {
  const rows = [
    ["Client", p.client],
    ["Sector", p.category],
    ["Scope", p.highlights.join(" · ")],
    ["Built with", p.tags.join(" · ")],
  ];
  return (
    <dl className="border-t border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="border-b border-line py-4">
          <dt className="text-[12.5px] font-medium text-slate">{k}</dt>
          <dd className="mt-1 text-[15px] font-semibold leading-snug text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Halo() {
  return (
    <span
      aria-hidden="true"
      className="absolute left-1/2 top-1/2 -z-10 size-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-brand)_22%,transparent),transparent)]"
    />
  );
}

/* Large screens: pinned story */
function PinnedStory() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const n = projects.length;
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));
  const p = projects[active];

  const jump = (i) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (span * (i + 0.5)) / n, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `calc(100vh + ${n * STEP_VH}vh)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center pt-20 pb-6">
        <Container>
          <SectionHeading kicker="Our work" title="Innovation, engineered by Sedulous" />
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-slate">{INTRO}</p>

          <div className="mt-[min(4vh,40px)] grid grid-cols-[56px_minmax(0,1fr)_auto_280px] items-center gap-10">
            {/* progress rail */}
            <ol aria-label="Projects" className="flex flex-col gap-2">
              {projects.map((x, i) => (
                <li key={x.slug}>
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-label={`Show ${x.title}`}
                    aria-current={i === active ? "step" : undefined}
                    className="group flex flex-col items-start gap-2 py-1"
                  >
                    <span className={`text-[12.5px] font-bold tabular-nums transition-colors ${i === active ? "text-brand-deep" : "text-slate group-hover:text-ink"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="relative ml-[7px] block h-[clamp(28px,5vh,44px)] w-[2px] overflow-hidden rounded bg-line">
                      <motion.span
                        className="absolute inset-0 origin-top bg-brand"
                        initial={false}
                        animate={{ scaleY: i < active ? 1 : i === active ? 0.6 : 0 }}
                        transition={{ duration: reduce ? 0 : 0.5, ease }}
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            {/* project text */}
            <div className="relative min-h-[300px]">
              <motion.div
                  key={p.slug}
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease } }}
                  aria-live="polite"
                >
                  <p className="text-[13px] font-semibold text-brand-deep">
                    {p.category} · {p.client}
                  </p>
                  <h3 className="mt-3 font-display text-[2.4rem] font-semibold leading-[1.1] text-ink">{p.title}</h3>
                  <p className="mt-4 max-w-[26rem] text-[15.5px] leading-7 text-slate">{p.text}</p>
                  <div className="mt-6">
                    <CaseLink p={p} />
                  </div>
              </motion.div>
              <p className="mt-10 flex items-center gap-2 text-[13px] text-slate">
                {active < n - 1 ? (
                  <>
                    Keep scrolling: {projects[active + 1].title} <LuArrowDown aria-hidden="true" className="size-3.5" />
                  </>
                ) : (
                  "That's the last project in this list."
                )}
              </p>
            </div>

            {/* phone, screens cross-fade */}
            <div className="relative isolate w-[min(250px,26vh)]">
              <Halo />
              <div className="relative">
                {projects.map((x, i) => (
                  <motion.div
                    key={x.slug}
                    className={i === 0 ? "relative" : "absolute inset-0"}
                    initial={false}
                    animate={{ opacity: i === active ? 1 : 0, y: i === active ? 0 : i < active ? -16 : 16 }}
                    transition={{ duration: reduce ? 0 : 0.55, ease }}
                    aria-hidden={i !== active}
                  >
                    <AndroidPhone src={x.screens[0]} alt={`${x.title} app`} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* facts */}
            <motion.div
              key={p.slug}
              initial={reduce ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.5, ease, delay: reduce ? 0 : 0.1 } }}
            >
              <Facts p={p} />
            </motion.div>
          </div>
        </Container>
      </div>
    </div>
  );
}

/* Small screens: stacked list */
function StackedList() {
  return (
    <Container className="lg:hidden">
      <SectionHeading kicker="Our work" title="Innovation, engineered by Sedulous" intro={INTRO} />
      <ol className="mt-10 space-y-8">
        {projects.map((p, i) => (
          <motion.li
            key={p.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease }}
            className="rounded-[24px] border border-line bg-panel p-6 sm:grid sm:grid-cols-[200px_1fr] sm:items-center sm:gap-8 sm:p-8"
          >
            <div className="relative isolate mx-auto w-[180px] sm:w-full">
              <Halo />
              <AndroidPhone src={p.screens[0]} alt={`${p.title} app`} />
            </div>
            <div className="mt-6 sm:mt-0">
              <p className="text-[12.5px] font-bold tabular-nums text-slate">{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</p>
              <p className="mt-2 text-[13px] font-semibold text-brand-deep">{p.category} · {p.client}</p>
              <h3 className="mt-2 font-display text-[1.75rem] font-semibold leading-tight text-ink">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-slate">{p.text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1.5 text-[13px] font-semibold text-slate">{t}</li>
                ))}
              </ul>
              <div className="mt-5">
                <CaseLink p={p} />
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </Container>
  );
}

function ProjectFan() {
  return (
    <section className="relative bg-night py-20 sm:py-24 lg:py-0">
      <PinnedStory />
      <StackedList />
    </section>
  );
}

export default ProjectFan;

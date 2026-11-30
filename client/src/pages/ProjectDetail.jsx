import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { LuArrowLeft, LuArrowRight, LuCircleAlert, LuCircleCheck, LuLightbulb, LuTrophy } from "react-icons/lu";
import Container from "../components/Container";
import PageHeader from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import CaseTile from "../components/CaseTile";
import PageBook from "../components/PageBook";
import TechIcon from "../components/TechIcon";
import { Laptop, Phone } from "../components/Devices";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import NotFound from "./NotFound";
import { projects } from "../data/site";
import { caseStudies } from "../data/extra";
import { techColor } from "../lib/techIcons";
import Seo from "../components/Seo";

const ease = [0.22, 1, 0.36, 1];
const headerPhoto = { Healthcare: "/photos/web.webp", Railways: "/photos/hero-train.webp", Workforce: "/photos/engineers.webp" };

/* Header panel: the project's screens in device frames */
function Screens({ p }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[420px]">
      <div aria-hidden="true" className="absolute inset-[15%] rounded-full bg-brand/35 blur-3xl" />
      {p.web ? (
        <>
          <motion.div className="absolute bottom-6 right-0 w-[92%]" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4, ease }}>
            <Laptop src={p.web} alt="" />
          </motion.div>
          <motion.div className="absolute bottom-0 left-0 z-10 w-[26%] -rotate-6" initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease }}>
            <Phone src={p.screens[0]} alt="" />
          </motion.div>
        </>
      ) : (
        p.screens.slice(0, 2).map((src, i) => (
          <motion.div
            key={src}
            className={`absolute top-2 w-[40%] ${i === 0 ? "left-[10%] -rotate-6" : "right-[10%] top-8 rotate-6"}`}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 + i * 0.15, ease }}
          >
            <Phone src={src} alt="" />
          </motion.div>
        ))
      )}
    </div>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const cs = caseStudies[p.slug] ?? { challenge: p.text, solution: [], results: [] };
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const related = [...projects.filter((x) => x.slug !== p.slug && x.category === p.category), ...projects.filter((x) => x.slug !== p.slug && x.category !== p.category)];
  const gallery = [...(p.web ? [{ src: p.web, web: true }] : []), ...p.screens.map((src) => ({ src }))];

  return (
    <>
      <Seo title={`${p.title} — case study`} description={p.text} image={p.screens[0]} />
      {/* 1. Hero */}
      <PageHeader
        image={headerPhoto[p.category] ?? "/photos/office.webp"}
        crumbs={[{ label: "Work", to: "/portfolio" }, { label: p.title }]}
        title={p.title}
        intro={p.text}
        aside={<Screens p={p} />}
      >
        <dl className="mt-8 grid max-w-xl grid-cols-2 gap-3 text-[14px] sm:grid-cols-3">
          {[
            ["Client", p.client],
            ["Sector", p.category],
            ["Platform", p.tags.join(" · ")],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-white/[.06] px-4 py-3 ring-1 ring-white/10 backdrop-blur">
              <dt className="text-[12px] font-semibold text-white/55">{k}</dt>
              <dd className="mt-0.5 font-semibold leading-snug text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      {/* challenge and solution */}
      <section className="py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="card h-full rounded-[22px] p-7 sm:p-9">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#f59e0b]/15 text-[#f59e0b]">
                <LuCircleAlert aria-hidden="true" className="size-6" />
              </span>
              <p className="mt-5 text-[14px] font-semibold text-brand-deep">The challenge</p>
              <h2 className="mt-1 text-[1.6rem] font-semibold tracking-[-0.02em] text-ink">What needed to change</h2>
              <p className="mt-4 text-[16.5px] leading-8 text-slate">{cs.challenge}</p>
            </div>
          </Reveal>
          <Reveal delay={0.12} className="h-full">
            <div className="theme-dark relative h-full overflow-hidden rounded-[22px] bg-[radial-gradient(120%_140%_at_0%_0%,#12b0e6_0%,#0a4a66_45%,#050c18_100%)] p-7 text-white ring-1 ring-white/10 sm:p-9">
              <div aria-hidden="true" className="aurora" />
              <span className="relative grid size-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                <LuLightbulb aria-hidden="true" className="size-6" />
              </span>
              <p className="relative mt-5 text-[14px] font-semibold text-[#bfefff]">Our solution</p>
              <h2 className="relative mt-1 text-[1.6rem] font-semibold tracking-[-0.02em] text-ink">What we built</h2>
              <ul className="relative mt-5 space-y-3">
                {cs.solution.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[16px] leading-7 text-ink/90">
                    <LuCircleCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#7fe0ff]" /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* screens */}
      <section className="overflow-hidden border-y border-line bg-soft py-20 sm:py-24">
        <Container>
          <SectionHeading kicker="Inside the app" title="Screens from the live system" />
          <Stagger className="mt-12 flex flex-wrap items-end justify-center gap-6 sm:gap-10" gap={0.1}>
            {gallery.map((g) => (
              <StaggerItem key={g.src} className={g.web ? "w-[88%] max-w-[560px]" : "w-[42%] max-w-[200px] sm:w-[200px]"}>
                <div className="transition-transform duration-700 hover:-translate-y-2">{g.web ? <Laptop src={g.src} alt={`${p.title} web screen`} /> : <Phone src={g.src} alt={`${p.title} app screen`} />}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* technologies used */}
      <section className="py-20 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading kicker="Technologies used" title="Built with" />
          <Stagger className="flex flex-wrap gap-3" gap={0.06}>
            {p.tags.map((t) => (
              <StaggerItem key={t}>
                <span style={{ "--c": techColor(t) }} className="card group inline-flex items-center gap-3 rounded-2xl px-5 py-4 transition-all duration-500 hover:-translate-y-1">
                  <span className="grid size-10 place-items-center rounded-xl bg-night ring-1 ring-line transition-colors duration-500 group-hover:bg-[#fff]">
                    <TechIcon name={t} className="size-5 text-slate transition-colors duration-500 group-hover:text-[var(--c)]" />
                  </span>
                  <span className="font-semibold text-ink">{t}</span>
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* results & achievements */}
      <section className="theme-dark relative overflow-hidden border-y border-line bg-night-2 py-20 sm:py-24 lg:py-28">
        <div aria-hidden="true" className="dots absolute inset-0 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" />
        <Container className="relative">
          <SectionHeading center kicker="Results & achievements" title="What it changed" />
          <Stagger className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-3" gap={0.1}>
            {(cs.results.length ? cs.results : p.highlights).map((r) => (
              <StaggerItem key={r}>
                <div className="card group relative h-full rounded-[20px] p-7 transition-all duration-500 hover:-translate-y-1">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] text-white shadow-[0_12px_24px_-10px_rgba(18,176,230,.9)] transition-transform duration-500 group-hover:rotate-[-8deg]">
                    <LuTrophy aria-hidden="true" className="size-5" />
                  </span>
                  <p className="mt-5 font-display text-[1.2rem] font-semibold leading-snug text-ink">{r}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {p.highlights.map((h) => (
              <li key={h} className="rounded-full border border-line px-3.5 py-1.5 text-[13.5px] font-semibold text-slate">
                {h}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* related projects + previous / next */}
      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading kicker="More work" title="Related projects" />
          <div className="mt-12">
            <PageBook key={p.slug} label="Related projects" items={related} getKey={(x) => x.slug} render={(x) => <CaseTile project={x} />} />
          </div>
          <nav aria-label="More case studies" className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
            <Link to={`/portfolio/${prev.slug}`} className="card group flex items-center gap-4 rounded-[16px] p-5 transition-all duration-500 hover:-translate-y-1">
              <LuArrowLeft aria-hidden="true" className="size-5 shrink-0 text-brand transition-transform duration-500 group-hover:-translate-x-1" />
              <span>
                <span className="block text-[12.5px] font-semibold text-slate">Previous project</span>
                <span className="block font-semibold text-ink">{prev.title}</span>
              </span>
            </Link>
            <Link to={`/portfolio/${next.slug}`} className="card group flex items-center justify-end gap-4 rounded-[16px] p-5 text-right transition-all duration-500 hover:-translate-y-1">
              <span>
                <span className="block text-[12.5px] font-semibold text-slate">Next project</span>
                <span className="block font-semibold text-ink">{next.title}</span>
              </span>
              <LuArrowRight aria-hidden="true" className="size-5 shrink-0 text-brand transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </nav>
        </Container>
      </section>
      {/* call to action: the footer card */}
    </>
  );
}

export default ProjectDetail;

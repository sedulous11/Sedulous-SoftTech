import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuArrowUpRight } from "react-icons/lu";
import Container from "../components/Container";
import PageHeader, { GlassCard } from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import ServiceIcon from "../components/ServiceIcon";
import TechIcon from "../components/TechIcon";
import { techColor } from "../lib/techIcons";
import AutoAccordion from "../components/AutoAccordion";
import { Stagger, StaggerItem } from "../components/Reveal";
import SwipeDeck from "../components/SwipeDeck";
import PageBook from "../components/PageBook";
import CaseTile from "../components/CaseTile";
import NotFound from "./NotFound";
import { projects, services } from "../data/site";
import Seo from "../components/Seo";

/* Projects that used each service; a service with none shows our latest work instead */
const relatedBySlug = {
  "web-development": ["pric", "biometric"],
  "mobile-app-development": ["sac-samastipur", "smpc", "crosscheck", "pric"],
  "iot-development": ["biometric"],
  "data-science-and-analytics": ["pric", "biometric"],
};

/* Header panel: the tools for this service */
function StackPanel({ s }) {
  return (
    <GlassCard>
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-brand text-white shadow-[0_10px_24px_-8px_rgba(18,176,230,.9)]">
          <ServiceIcon name={s.icon} className="size-5" />
        </span>
        <p className="font-display text-[1.1rem] font-semibold">Tools we use</p>
      </div>
      <ul className="mt-5 grid grid-cols-3 gap-2.5">
        {s.stack.slice(0, 6).map((t) => (
          <li key={t} className="flex flex-col items-center gap-2 rounded-xl bg-white/[.06] px-2 py-3 text-center ring-1 ring-white/10">
            <TechIcon name={t} className="size-6 text-white/85" />
            <span className="text-[12px] font-semibold leading-tight text-white/75">{t}</span>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}

/* Photo stage beside the "What's included" list */
function Stage({ s, active }) {
  const reduce = useReducedMotion();
  const o = s.offerings[active];
  return (
    <div className="relative mx-auto aspect-[4/3.4] w-full max-w-[560px]">
      <motion.div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[32px] border-2 border-dashed border-brand/30"
        animate={reduce ? undefined : { rotate: [0, 1.5, 0, -1.5, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-brand/30 blur-3xl" />
      <div className="theme-dark relative size-full overflow-hidden rounded-[24px] ring-1 ring-line">
        <img src={s.photo} alt="" className="absolute inset-0 size-full scale-105 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,12,24,.1)_30%,rgba(5,12,24,.9)_100%)]" />
        <span className="absolute left-5 top-5 grid size-14 place-items-center rounded-2xl bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] text-white shadow-[0_14px_28px_-10px_rgba(18,176,230,.9)]">
          <ServiceIcon name={s.icon} className="size-6" />
        </span>
        <div className="absolute inset-x-5 bottom-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl bg-[#0a1424]/60 p-5 ring-1 ring-white/15 backdrop-blur-xl"
            >
              <p className="text-[12.5px] font-semibold text-brand">Included</p>
              <p className="mt-1 font-display text-[1.25rem] font-semibold text-white">{o.title}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-3 flex justify-center gap-1.5">
            {s.offerings.map((x, i) => (
              <span key={x.title} aria-hidden="true" className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-brand" : "w-1.5 bg-white/40"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceDetail() {
  const { slug } = useParams();
  const reduce = useReducedMotion();
  const s = services.find((x) => x.slug === slug);
  if (!s) return <NotFound />;
  const others = services.filter((x) => x.slug !== slug);
  const own = (relatedBySlug[slug] ?? []).map((k) => projects.find((p) => p.slug === k)).filter(Boolean);
  const related = { own: own.length > 0, list: own.length ? own : projects };

  return (
    <>
      <Seo title={`${s.title} services`} description={s.intro} image={s.photo} />
      <PageHeader
        image={s.photo}
        crumbs={[{ label: "Services", to: "/services" }, { label: s.title }]}
        title={s.title}
        intro={s.intro}
        aside={<StackPanel s={s} />}
      >
        <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
          <Button to="/contact" arrow magnetic shine>
            Discuss your project
          </Button>
          <Button to={`/services/${s.slug}#related`} variant="on-photo">
            See related work
          </Button>
        </div>
      </PageHeader>

      <section className="py-16 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading kicker={s.title} title="What's included" />
          <AutoAccordion key={s.slug} items={s.offerings} duration={5000} className="mt-14">
            {(active) => <Stage s={s} active={active} />}
          </AutoAccordion>
        </Container>
      </section>

      {/* tools on a navy band */}
      <section className="theme-dark relative overflow-hidden border-y border-line bg-night-2 py-16 sm:py-24 lg:py-28">
        <div aria-hidden="true" className="dots absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_0%,#000,transparent)]" />
        <div aria-hidden="true" className="absolute -bottom-48 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
        <Container className="relative">
          <SectionHeading center kicker="Technology" title="Tools we use" />
          <Stagger key={s.slug} className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-2.5 sm:mt-14 sm:gap-4" gap={0.06}>
            {s.stack.map((t, i) => (
              <StaggerItem key={t} className="w-[calc((100%-1.25rem)/3)] sm:w-auto">
                <motion.div
                  animate={reduce ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 4 + (i % 3) * 0.7, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                  style={{ "--c": techColor(t) }}
                  className="card group flex w-full flex-col items-center gap-2.5 rounded-[18px] px-2 py-4 sm:w-[150px] sm:gap-3 sm:px-4 sm:py-6"
                >
                  <span className="grid size-14 place-items-center rounded-2xl bg-night ring-1 ring-line transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-[#fff] group-hover:shadow-[0_12px_28px_-10px_var(--c)]">
                    <TechIcon name={t} className="size-7 text-slate transition-colors duration-500 group-hover:text-[var(--c)]" />
                  </span>
                  <span className="text-center text-[13px] font-semibold text-ink sm:text-[15px]">{t}</span>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* work that used this service */}
      <section id="related" className="scroll-mt-20 py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading kicker="Case studies" title={related.own ? "Related work" : "Recent work"} />
            <Link to="/portfolio" className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-deep transition-colors hover:text-ink">
              All projects <LuArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-12">
            <PageBook key={s.slug} label="Related projects" items={related.list} getKey={(p) => p.slug} render={(p) => <CaseTile project={p} />} />
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading kicker="Explore more" title="Other services" />
          <SwipeDeck from="sm" grid="sm:grid-cols-2 sm:gap-4 lg:grid-cols-4" label="Other services" className="mt-10 sm:mt-12">
            {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/services/${o.slug}`}
                  className="theme-dark group relative flex h-[300px] flex-col justify-end overflow-hidden rounded-[20px] p-6 ring-1 ring-line"
                >
                  <img src={o.photo} alt="" loading="lazy" className="absolute inset-0 size-full scale-[1.06] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.16]" />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,12,24,.1)_0%,rgba(5,12,24,.65)_45%,rgba(5,12,24,.95)_100%)]" />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(120deg,rgba(18,176,230,.4),transparent_55%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-[#fff] text-[#0a1424] transition-all duration-500 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
                    <LuArrowUpRight aria-hidden="true" className="size-5" />
                  </span>
                  <span className="relative grid size-11 place-items-center rounded-xl bg-brand text-white shadow-[0_10px_24px_-8px_rgba(18,176,230,.9)]">
                    <ServiceIcon name={o.icon} className="size-5" />
                  </span>
                  <span className="relative mt-4 font-display text-xl font-semibold text-white">{o.title}</span>
                  <span className="relative mt-1.5 text-[14px] leading-6 text-white/75">{o.short}</span>
                </Link>
            ))}
          </SwipeDeck>
        </Container>
      </section>
    </>
  );
}

export default ServiceDetail;

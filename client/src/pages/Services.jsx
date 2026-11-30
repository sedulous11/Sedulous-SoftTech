import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { LuArrowUpRight, LuCheck, LuArrowDown } from "react-icons/lu";
import Container from "../components/Container";
import PageHeader, { GlassCard } from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import ServiceIcon from "../components/ServiceIcon";
import Button from "../components/Button";
import { CircuitArt } from "../components/art/LineArt";
import EngagementModels from "../sections/home/EngagementModels";
import ServiceFlow from "../sections/services/ServiceFlow";
import ServiceBenefits from "../sections/services/ServiceBenefits";
import QualitySecurity from "../sections/home/QualitySecurity";
import { services } from "../data/site";
import Seo from "../components/Seo";

/* Header panel: jump links to each practice */
function ServiceIndex() {
  return (
    <GlassCard className="p-3">
      <p className="px-3 pb-2 pt-2 text-[13px] font-semibold text-white/60">Five practices, one team</p>
      <ul>
        {services.map((s) => (
          <li key={s.slug}>
            <a
              href={`#${s.slug}`}
              className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[.08]"
            >
              <span className="grid size-9 place-items-center rounded-lg bg-white/10 text-brand ring-1 ring-white/10 transition-colors group-hover:bg-brand group-hover:text-white">
                <ServiceIcon name={s.icon} className="size-[18px]" />
              </span>
              <span className="flex-1 text-[15px] font-semibold">{s.title}</span>
              <LuArrowDown aria-hidden="true" className="size-4 text-white/40 transition-all group-hover:translate-y-0.5 group-hover:text-brand" />
            </a>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}

/* One practice. On large screens cards stick and stack, the ones underneath shrinking back. */
function StackCard({ s, i, n, progress }) {
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1) / n)], [0, i === n - 1 ? 0 : 0.35]);
  return (
    <div id={s.slug} className="scroll-mt-28 lg:sticky" style={{ top: 104 + i * 18 }}>
      <motion.article
        style={reduce ? undefined : { scale }}
        className="card relative origin-top overflow-hidden rounded-[24px] p-5 sm:p-9"
      >
        <div aria-hidden="true" className="dots absolute -right-10 -top-10 size-64 opacity-50 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="flex flex-col">
            <span className="grid size-14 place-items-center rounded-2xl bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] text-white shadow-[0_14px_28px_-10px_rgba(18,176,230,.9)]">
              <ServiceIcon name={s.icon} className="size-6" />
            </span>
            <h2 className="mt-5 text-[1.6rem] font-semibold tracking-[-0.025em] text-ink sm:text-[2.2rem]">{s.title}</h2>
            <p className="mt-4 max-w-lg text-[16.5px] leading-8 text-slate">{s.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button to={`/services/${s.slug}`} arrow>
                More about {s.title.toLowerCase()}
              </Button>
            </div>
          </div>
          <div className="group relative min-h-[220px] overflow-hidden rounded-[18px] lg:min-h-0">
            <img src={s.photo} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(5,12,24,.85)_100%)]" />
            <ul className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
              {s.stack.slice(0, 4).map((t) => (
                <li key={t} className="rounded-full bg-[#fff]/15 px-3 py-1 text-[12.5px] font-semibold text-white ring-1 ring-white/25 backdrop-blur-md">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="relative mt-7 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-line pt-6 sm:gap-x-6 lg:grid-cols-4">
          {s.offerings.map((o) => (
            <li key={o.title} className="group/o">
              <h3 className="flex items-start gap-2 font-sans text-[14.5px] font-semibold leading-snug text-ink sm:items-center sm:text-[16px]">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-soft sm:mt-0 text-brand-deep transition-colors group-hover/o:bg-brand group-hover/o:text-white">
                  <LuCheck aria-hidden="true" className="size-3" strokeWidth={3} />
                </span>
                {o.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-5 text-slate sm:mt-2 sm:text-[14.5px] sm:leading-6">{o.text}</p>
            </li>
          ))}
        </ul>
        {/* darkens slightly as the next card slides over */}
        {!reduce && (
          <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 hidden bg-night lg:block" />
        )}
      </motion.article>
    </div>
  );
}

function ServicesPage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <>
      <Seo title={"Services"} description={"Web development, mobile apps, IoT and sensors, AI and machine learning, and data analytics — built by one team in Noida."} image={"/photos/developer.webp"} />
      <PageHeader image="/photos/developer.webp"
        crumbs={[{ label: "Services" }]}
        title="What we build"
        intro="Five practices, one team. Pick a single service or combine them — most of our projects connect hardware, apps and data."
        aside={<ServiceIndex />}
      />

      <ServiceFlow />

      <section className="border-t border-line py-16 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-end gap-8 md:grid-cols-[1fr_300px]">
            <SectionHeading kicker="Service categories" title="Pick one, or combine them" />
            <CircuitArt className="hidden max-w-[300px] md:block" />
          </div>
          <div ref={ref} className="mt-14 space-y-6 lg:space-y-10">
            {services.map((s, i) => (
              <StackCard key={s.slug} s={s} i={i} n={services.length} progress={scrollYProgress} />
            ))}
          </div>
          <p className="mt-12 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-center text-[15.5px] text-slate">
            Not sure which fits?{" "}
            <Link to="/contact" className="inline-flex items-center gap-1 font-semibold text-brand-deep hover:text-ink transition-colors">
              Book a free consultation <LuArrowUpRight aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </section>

      <ServiceBenefits />
      {/* pricing / packages */}
      <EngagementModels />
      <QualitySecurity />
      {/* call to action: the footer card */}
    </>
  );
}

export default ServicesPage;

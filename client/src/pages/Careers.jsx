import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { LuArrowDown, LuBriefcase, LuLayers, LuUsers, LuTarget, LuCode, LuBrainCircuit, LuPenTool, LuTrendingUp, LuMapPin, LuClock, LuChevronDown, LuCircleCheck, LuNavigation, LuSend } from "react-icons/lu";
import Container from "../components/Container";
import PageHeader, { GlassCard } from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import SpotCard from "../components/SpotCard";
import Marquee from "../components/Marquee";
import RollingCounter from "../components/RollingCounter";
import SwipeDeck from "../components/SwipeDeck";
import DevConsole from "../components/DevConsole";
import ApplicationForm from "../components/ApplicationForm";
import Testimonials from "../components/Testimonials";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import Tilt from "../components/Tilt";
import { culture, benefitsHR, growth, hiringSteps, jobDetails, employeeTestimonials } from "../data/extra";
import { keyIcons } from "../lib/keyIcons";
import { readOffice } from "../lib/officeHours";
import { company, jobs, perks } from "../data/site";
import Seo from "../components/Seo";

const perkIcons = [LuBriefcase, LuLayers, LuUsers, LuTarget];
const teamIcons = { Engineering: LuCode, AI: LuBrainCircuit, Design: LuPenTool, Sales: LuTrendingUp };
const teams = ["All", ...new Set(jobs.map((j) => j.team))];
const photos = ["/photos/team-meeting.webp", "/photos/engineers.webp", "/photos/developer.webp", "/photos/team-group.webp", "/photos/laptop-work.webp", "/photos/office.webp"];

/* Header panel: how many roles are open, and a few of them */
function HiringPanel() {
  return (
    <GlassCard>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#22c55e]/15 px-3 py-1 text-[12.5px] font-semibold text-[#4ade80] ring-1 ring-[#22c55e]/30">
          <span className="relative size-2 rounded-full bg-[#22c55e]">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#22c55e]/70" />
          </span>
          We're hiring
        </span>
        <span className="text-[13px] text-white/55">Noida</span>
      </div>
      <p className="mt-5 flex items-end gap-3">
        <span className="font-display text-[3.4rem] font-semibold leading-none tracking-[-0.04em]">
          <RollingCounter value={String(jobs.length)} />
        </span>
        <span className="pb-1.5 text-[15px] text-white/70">open positions</span>
      </p>
      <ul className="mt-5 space-y-2">
        {jobs.slice(0, 4).map((j) => (
          <li key={j.title} className="flex items-center gap-2.5 text-[14.5px] text-white/80">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" /> {j.title}
          </li>
        ))}
      </ul>
      <a href="#openings" className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand hover:text-white transition-colors">
        See open positions <LuArrowDown aria-hidden="true" />
      </a>
    </GlassCard>
  );
}

/* 9. A job you can open for the summary, responsibilities and requirements */
function JobRow({ j, open, onToggle, onApply }) {
  const Icon = teamIcons[j.team] ?? LuBriefcase;
  const d = jobDetails[j.title];
  const id = `job-${j.title.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div className={`card group relative overflow-hidden rounded-[18px] transition-all duration-500 ${open ? "border-brand/50" : ""}`}>
      <span aria-hidden="true" className={`absolute inset-0 origin-left bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-brand)_14%,transparent),transparent_70%)] transition-transform duration-700 ${open ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
      <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id} className="relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 p-4 text-left sm:gap-6 sm:p-6">
        <span className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-all duration-500 sm:size-14 ${open ? "rotate-[-6deg] bg-brand text-white" : "bg-brand-soft text-brand-deep group-hover:rotate-[-6deg] group-hover:bg-brand group-hover:text-white"}`}>
          <Icon aria-hidden="true" className="size-6" />
        </span>
        <span>
          <span className="block font-display text-[1.2rem] font-semibold text-ink sm:text-[1.4rem]">{j.title}</span>
          <span className="mt-2 flex flex-wrap gap-2 text-[13px] font-medium text-slate">
            <span className="rounded-full border border-line px-2.5 py-0.5">{j.team}</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5"><LuMapPin aria-hidden="true" className="size-3" />{j.location}</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-0.5"><LuClock aria-hidden="true" className="size-3" />{j.type}</span>
          </span>
        </span>
        <span className={`grid size-10 place-items-center rounded-full border transition-all duration-500 ${open ? "rotate-180 border-brand bg-brand text-white" : "border-line text-ink"}`}>
          <LuChevronDown aria-hidden="true" className="size-5" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && d && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden"
          >
            <div className="border-t border-line px-4 pb-6 pt-5 sm:px-6 sm:pl-[6.5rem]">
              <p className="text-[16px] leading-7 text-ink">{d.summary}</p>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {[["What you'll do", d.responsibilities], ["What we're looking for", d.requirements]].map(([h, list]) => (
                  <div key={h}>
                    <p className="text-[14px] font-semibold text-brand-deep">{h}</p>
                    <ul className="mt-3 space-y-2">
                      {list.map((x) => (
                        <li key={x} className="flex items-start gap-2.5 text-[15px] leading-6 text-slate">
                          <LuCircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" /> {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onApply(j.title)}
                className="btn-shine mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(18,176,230,.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-deep"
              >
                Apply for this role <LuSend aria-hidden="true" className="size-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 4. Our workplace: the office, with live open status */
function Workplace() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  const { open } = readOffice(now);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.office.mapQuery)}`;
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <Reveal className="relative">
          <div className="group relative overflow-hidden rounded-[24px] ring-1 ring-line">
            <img src="/photos/office.webp" alt="The Sedulous SoftTech office in Noida" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050c18]/70 via-transparent" />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#050c18]/70 px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur">
              <span className={`size-2 rounded-full ${open ? "bg-[#22c55e]" : "bg-[#f59e0b]"}`} /> {open ? "Office open now" : "Office closed now"}
            </span>
          </div>
          <img src="/photos/team-meeting.webp" alt="" loading="lazy" className="absolute -bottom-8 -right-4 hidden w-[38%] rounded-[18px] object-cover shadow-[0_30px_60px_-24px_rgba(10,26,47,.7)] ring-4 ring-night sm:block" />
        </Reveal>
        <div>
          <SectionHeading kicker="Our workplace" title="One office, one team, in Noida" intro="Developers, designers, hardware engineers and project leads work side by side, so questions get answered at the next desk." />
          <ul className="mt-8 space-y-3">
            <li className="flex items-start gap-3.5"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-deep"><LuMapPin aria-hidden="true" className="size-5" /></span><span className="pt-2 text-[15.5px] font-semibold text-ink">{company.office.lines.join(", ")}</span></li>
            <li className="flex items-start gap-3.5"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-deep"><LuClock aria-hidden="true" className="size-5" /></span><span className="pt-2 text-[15.5px] font-semibold text-ink">{company.hours}</span></li>
          </ul>
          <a href={directions} target="_blank" rel="noopener noreferrer" className="group mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-brand-deep transition-colors hover:text-ink">
            <LuNavigation aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> Get directions
          </a>
        </div>
      </Container>
    </section>
  );
}

function Careers() {
  const [team, setTeam] = useState("All");
  const [openJob, setOpenJob] = useState(null);
  const [applyRole, setApplyRole] = useState("");
  const shown = team === "All" ? jobs : jobs.filter((j) => j.team === team);
  const apply = (title) => {
    setApplyRole(title);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <>
      <Seo title={"Careers"} description={"Join Sedulous SoftTech in Noida — open roles for MERN, React, Node.js, AI/ML developers, UI/UX designers and business development."} image={"/photos/team-meeting.webp"} />
      {/* 1. Hero */}
      <PageHeader image="/photos/team-meeting.webp"
        crumbs={[{ label: "Careers" }]}
        title="Build things people rely on"
        intro="Join a small team in Noida working across web, mobile, IoT hardware and AI — on systems that run in railway divisions, hospitals and businesses every day."
        aside={<HiringPanel />}
        asideOnPhone
      />

      {/* 2. Why work with us */}
      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading center kicker="Why work with us" title="Real work, real ownership" />
          <SwipeDeck from="sm" grid="sm:grid-cols-2 sm:gap-5 lg:grid-cols-4" label="Why work with us" className="mt-10 sm:mt-14">
            {perks.map((p, i) => (
              <SpotCard key={p.title} icon={perkIcons[i]} title={p.title} text={p.text} />
            ))}
          </SwipeDeck>
        </Container>
      </section>

      {/* 3. Company culture */}
      <section className="border-y border-line bg-soft py-20 sm:py-24 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading kicker="Company culture" title="How we work together" intro="A few habits that make a small team move fast without breaking things." />
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2" gap={0.08}>
            {culture.map((c) => {
              const Icon = keyIcons[c.icon];
              return (
                <StaggerItem key={c.title}>
                  <Tilt className="h-full" max={4}>
                    <div className="card group h-full rounded-[20px] p-6 transition-all duration-500 sm:p-7">
                      <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand-deep transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-brand group-hover:text-white">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <h3 className="mt-5 text-[1.15rem] font-semibold text-ink">{c.title}</h3>
                      <p className="mt-2 text-[15px] leading-7 text-slate">{c.text}</p>
                    </div>
                  </Tilt>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      <Workplace />

      {/* 5. Employee benefits */}
      <section className="theme-dark relative overflow-hidden border-y border-line bg-night-2 py-20 sm:py-24 lg:py-28">
        <div aria-hidden="true" className="dots absolute inset-0 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" />
        <Container className="relative">
          <SectionHeading center kicker="Employee benefits" title="What you get" />
          <SwipeDeck from="sm" grid="sm:grid-cols-2 sm:gap-5 lg:grid-cols-4" label="Employee benefits" className="mt-10 sm:mt-14">
            {benefitsHR.map((b) => (
              <SpotCard key={b.title} icon={keyIcons[b.icon]} title={b.title} text={b.text} />
            ))}
          </SwipeDeck>
        </Container>
      </section>

      {/* 6. Learning & growth: a path from trainee to lead */}
      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading kicker="Learning & growth" title="Where you can go from here" />
          <ol className="relative mt-12 grid gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden="true" className="absolute left-[12%] right-[12%] top-[27px] hidden h-0.5 bg-gradient-to-r from-brand/20 via-brand to-brand/20 lg:block" />
            {growth.map((g, i) => (
              <Reveal as="li" key={g.title} delay={i * 0.1} className="relative">
                <span className="relative z-10 mx-auto grid size-14 place-items-center rounded-full border-4 border-night bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] font-display text-[13px] font-semibold text-white shadow-[0_12px_24px_-8px_rgba(18,176,230,.9)] lg:mx-0 lg:ml-[calc(50%-28px)]">
                  {g.stage}
                </span>
                <div className="card mt-5 rounded-[18px] p-6 text-center transition-all duration-500 hover:-translate-y-1">
                  <h3 className="text-[1.15rem] font-semibold text-ink">{g.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-slate">{g.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7–9. Current openings, job categories and job details */}
      <section id="openings" className="theme-dark relative scroll-mt-20 overflow-hidden border-y border-line bg-night-2 py-20 sm:py-24 lg:py-28">
        <div aria-hidden="true" className="dots absolute inset-0 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" />
        <div aria-hidden="true" className="absolute -right-40 -top-40 size-[520px] rounded-full bg-brand/15 blur-3xl" />
        <Container className="relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading kicker="Current job openings" title="Open positions" intro="Open a role to see what you'll do and what we're looking for." />
            <LayoutGroup>
              <div role="group" aria-label="Job categories" className="flex flex-wrap gap-1.5 rounded-[22px] border border-line bg-panel p-1.5 sm:rounded-full">
                {teams.map((t) => {
                  const on = team === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setTeam(t)}
                      className={`relative rounded-full px-4 py-2 text-[14.5px] font-semibold transition-colors ${on ? "text-white" : "text-slate hover:text-ink"}`}
                    >
                      {on && (
                        <motion.span
                          layoutId="team-filter"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{t}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
          <motion.ul layout className="mt-12 space-y-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((j) => (
                <motion.li
                  key={j.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <JobRow j={j} open={openJob === j.title} onToggle={() => setOpenJob((o) => (o === j.title ? null : j.title))} onApply={apply} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </Container>
      </section>

      {/* 10. Hiring process */}
      <section className="py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading center kicker="Hiring process" title="Four steps, about two weeks" />
          <ol className="relative mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((h, i) => {
              const Icon = keyIcons[h.icon];
              return (
                <Reveal as="li" key={h.title} delay={i * 0.1}>
                  <div className="card group relative h-full overflow-hidden rounded-[20px] p-6 transition-all duration-500 hover:-translate-y-1 sm:p-7">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-brand-deep transition-transform duration-700 group-hover:scale-x-100" />
                    <div className="flex items-center justify-between">
                      <span className="grid size-12 place-items-center rounded-2xl bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] text-white shadow-[0_12px_24px_-10px_rgba(18,176,230,.9)] transition-transform duration-500 group-hover:rotate-[-8deg]">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span className="text-[13px] font-semibold text-brand-deep">Step {i + 1}</span>
                    </div>
                    <h3 className="mt-5 text-[1.2rem] font-semibold text-ink">{h.title}</h3>
                    <p className="mt-2 text-[15px] leading-6 text-slate">{h.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* 11. Employee testimonials (shows once real quotes are added in data/extra.js) */}
      <Testimonials items={employeeTestimonials} kicker="Employee testimonials" title="In the team's own words" dark />

      {/* 12. Employee gallery */}
      <section className="border-y border-line bg-soft py-20 sm:py-24">
        <Container>
          <SectionHeading center kicker="Employee gallery" title="Life at Sedulous" />
        </Container>
        <div className="mt-12">
          <Marquee
            label="Photos from our office"
            items={photos}
            slow
            gap="gap-5"
            renderItem={(src) => (
              <img src={src} alt="" loading="lazy" className="h-[170px] w-[250px] rounded-[18px] object-cover shadow-[0_20px_40px_-24px_rgba(10,26,47,.6)] ring-1 ring-line transition-transform duration-500 hover:scale-[1.03] sm:h-[240px] sm:w-[360px]" />
            )}
          />
        </div>
      </section>

      {/* the developer way in: a small working terminal */}
      <section className="py-20 sm:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            kicker="For developers"
            title="Get to know us the developer way"
            intro="Type a command, or tap one, to see who we are, the tools we use and how to apply."
          />
          <DevConsole />
        </Container>
      </section>

      {/* 13–15. General application form with resume upload */}
      <section id="apply" className="theme-dark relative scroll-mt-20 overflow-hidden border-t border-line bg-night-2 py-20 sm:py-24 lg:py-28">
        <div aria-hidden="true" className="absolute -left-40 top-20 size-[480px] rounded-full bg-brand/15 blur-3xl" />
        <Container className="relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading kicker="Apply now" title="Send us your application" intro="Apply for an open role, or send a general application if you don't see yours. We read every one." />
            <p className="mt-6 text-[15px] text-slate">
              Prefer email? Send your CV to{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-brand-deep transition-colors hover:text-ink">
                {company.email}
              </a>
              .
            </p>
          </div>
          <ApplicationForm role={applyRole} />
        </Container>
      </section>
    </>
  );
}

export default Careers;

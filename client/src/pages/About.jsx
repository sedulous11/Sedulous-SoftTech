import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { LuHeartHandshake, LuLayers, LuShieldCheck, LuSparkles, LuGraduationCap, LuTarget, LuEye, LuQuote } from "react-icons/lu";
import Container from "../components/Container";
import PageHeader, { GlassCard } from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import FillText from "../components/FillText";
import TeamGrid from "../components/TeamGrid";
import SpotCard from "../components/SpotCard";
import Tilt from "../components/Tilt";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import SwipeDeck from "../components/SwipeDeck";
import { values, team } from "../data/site";
import { intro, story, whoWeAre, mission, achievements, journey } from "../data/extra";
import { keyIcons } from "../lib/keyIcons";
import Seo from "../components/Seo";

const valueIcons = [LuHeartHandshake, LuLayers, LuShieldCheck, LuSparkles];
const lead = team.find((m) => m.lead) ?? team[0];
const ease = [0.22, 1, 0.36, 1];

/* Header panel: faces from the team and what sets it apart */
function TeamGlance() {
  return (
    <GlassCard>
      <div className="flex -space-x-3">
        {team.slice(0, 5).map((m) => (
          <img key={m.name} src={m.photo} alt="" className="size-12 rounded-full object-cover object-top ring-2 ring-[#0a1424]" />
        ))}
        <span className="grid size-12 place-items-center rounded-full bg-brand text-[13px] font-bold ring-2 ring-[#0a1424]">+{team.length - 5}</span>
      </div>
      <p className="mt-5 font-display text-[1.25rem] font-semibold leading-snug">The people behind the systems</p>
      <ul className="mt-4 space-y-2.5 text-[14.5px] text-white/80">
        <li className="flex items-center gap-2.5"><LuGraduationCap aria-hidden="true" className="size-4 text-brand" /> IIT-led engineering</li>
        <li className="flex items-center gap-2.5"><LuLayers aria-hidden="true" className="size-4 text-brand" /> Hardware to cloud, one team</li>
        <li className="flex items-center gap-2.5"><LuShieldCheck aria-hidden="true" className="size-4 text-brand" /> Proven with government</li>
      </ul>
    </GlassCard>
  );
}

/* 2. Company introduction: one statement that fills with colour as you scroll */
function Introduction() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <p className="flex items-center gap-2 text-[14px] font-semibold text-brand-deep">
            <span aria-hidden="true" className="size-2 rotate-45 rounded-[2px] bg-brand" /> Company introduction
          </p>
        </Reveal>
        <FillText
          text={intro}
          className="mt-6 max-w-5xl text-[1.6rem] font-semibold leading-[1.3] tracking-[-0.02em] text-ink sm:text-[2.2rem] lg:text-[2.6rem]"
        />
      </Container>
    </section>
  );
}

/* 3. Our story: the prose beside a parallax photo collage */
function Story() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-20, 40]);
  return (
    <section ref={ref} className="border-t border-line pb-20 pt-20 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionHeading kicker="Our story" title="Trusted by Indian Railways, the Income Tax Department and PSUs" />
          <div className="mt-8 space-y-5 text-[16.5px] leading-8 text-slate">
            {story.map((p, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p className={i === 0 ? "border-l-2 border-brand pl-5 text-ink" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="relative mx-auto aspect-[5/4] w-full max-w-[520px]">
          <div aria-hidden="true" className="absolute inset-[10%] rounded-full bg-brand/25 blur-3xl" />
          <motion.img
            style={reduce ? undefined : { y: y1 }}
            src="/photos/team-group.webp"
            alt="The Sedulous SoftTech team"
            loading="lazy"
            className="absolute left-0 top-0 h-[78%] w-[78%] rounded-[22px] object-cover shadow-[0_30px_60px_-28px_rgba(10,26,47,.6)] ring-1 ring-line"
          />
          <motion.img
            style={reduce ? undefined : { y: y2 }}
            src="/photos/engineers.webp"
            alt=""
            loading="lazy"
            className="absolute bottom-0 right-0 h-[52%] w-[52%] rounded-[20px] object-cover shadow-[0_30px_60px_-24px_rgba(10,26,47,.7)] ring-4 ring-panel"
          />
        </div>
      </Container>
    </section>
  );
}

/* 4. Who we are: three things that describe the company */
function WhoWeAre() {
  return (
    <section className="border-y border-line bg-soft py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading center kicker="Who we are" title="Engineers, builders and long-term partners" />
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3 sm:mt-16" gap={0.1}>
          {whoWeAre.map((w) => {
            const Icon = keyIcons[w.icon];
            return (
              <StaggerItem key={w.title}>
                <Tilt className="h-full" max={4}>
                  <div className="card group relative h-full overflow-hidden rounded-[20px] p-7 text-center sm:p-8">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-brand-deep transition-transform duration-700 group-hover:scale-x-100" />
                    <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-brand-soft text-brand-deep transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-brand group-hover:text-white">
                      <Icon aria-hidden="true" className="size-7" />
                    </span>
                    <h3 className="mt-6 text-[1.25rem] font-semibold tracking-[-0.01em] text-ink">{w.title}</h3>
                    <p className="mt-3 text-[15.5px] leading-7 text-slate">{w.text}</p>
                  </div>
                </Tilt>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}

/* 5. Mission & vision: two large cards */
function MissionVision() {
  const items = [
    { icon: LuTarget, label: "Our mission", text: mission.mission },
    { icon: LuEye, label: "Our vision", text: mission.vision },
  ];
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading kicker="Mission & vision" title="Why we do what we do" />
        <div className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-2">
          {items.map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={i * 0.12} className="h-full">
              <div
                className={`group relative h-full overflow-hidden rounded-[24px] p-8 sm:p-10 ${
                  i === 0
                    ? "theme-dark bg-[radial-gradient(120%_140%_at_0%_0%,#12b0e6_0%,#0a4a66_45%,#050c18_100%)] text-white ring-1 ring-white/10"
                    : "card"
                }`}
              >
                {i === 0 && <div aria-hidden="true" className="aurora" />}
                <span aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full border-[36px] border-current opacity-[.06] transition-transform duration-[1.2s] group-hover:scale-110" />
                <span className={`relative grid size-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] ${i === 0 ? "bg-white/15 ring-1 ring-white/25" : "bg-brand-soft text-brand-deep"}`}>
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <p className={`relative mt-6 text-[14px] font-semibold ${i === 0 ? "text-[#bfefff]" : "text-brand-deep"}`}>{label}</p>
                <p className="relative mt-3 font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[1.5rem]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 8. Founder's message */
function FounderMessage() {
  return (
    <section className="theme-dark relative overflow-hidden border-y border-line bg-night-2 py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="dots absolute inset-0 opacity-60 [mask-image:radial-gradient(60%_60%_at_70%_50%,#000,transparent)]" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-[380px]">
          <div className="relative">
            <span aria-hidden="true" className="absolute -inset-3 rounded-[28px] border-2 border-dashed border-brand/35" />
            <img src={lead.photo} alt={lead.name} loading="lazy" className="relative aspect-[4/5] w-full rounded-[22px] object-cover object-top shadow-[0_30px_70px_-30px_rgba(18,176,230,.6)]" />
            {lead.credentials && (
              <span className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-4 py-2 text-[13px] font-semibold text-white shadow-[0_12px_24px_-10px_rgba(18,176,230,.9)]">
                <LuGraduationCap aria-hidden="true" className="size-4" /> {lead.credentials}
              </span>
            )}
          </div>
        </Reveal>
        <div>
          <SectionHeading kicker="Founder's message" title="A word from our founder" />
          <Reveal delay={0.1}>
            <LuQuote aria-hidden="true" className="mt-8 size-12 text-brand" />
            <blockquote className="mt-4 font-display text-[1.35rem] font-medium leading-[1.55] tracking-[-0.01em] text-ink sm:text-[1.6rem]">
              {lead.message}
            </blockquote>
            <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
              <span aria-hidden="true" className="h-px w-10 bg-brand" />
              <div>
                <p className="font-display text-[1.2rem] font-semibold text-ink">{lead.name}</p>
                <p className="text-[14.5px] font-semibold text-brand-deep">{lead.role}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* 10. Achievements */
function Achievements() {
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading kicker="Company achievements" title="What our work has added up to" />
        <SwipeDeck from="sm" grid="sm:grid-cols-2 sm:gap-5 lg:grid-cols-4" label="Company achievements" className="mt-10 sm:mt-14">
          {achievements.map((a) => (
            <SpotCard key={a.title} icon={keyIcons[a.icon]} title={a.title} text={a.text} />
          ))}
        </SwipeDeck>
      </Container>
    </section>
  );
}

/* 11. Journey: the cyan line fills as you scroll and each milestone lights up */
function Journey() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <section className="border-t border-line bg-soft py-20 sm:py-24 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading kicker="Our journey" title="From websites to the systems India runs on" />
        </div>
        <ol ref={ref} className="relative space-y-9 pl-16 sm:space-y-11">
          <span aria-hidden="true" className="absolute bottom-2 left-[23px] top-2 w-0.5 rounded-full bg-line" />
          <motion.span
            aria-hidden="true"
            style={reduce ? undefined : { scaleY: fill }}
            className="absolute bottom-2 left-[23px] top-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-brand to-brand-deep shadow-[0_0_14px_rgba(18,176,230,.8)]"
          />
          {journey.map((j, i) => {
            const Icon = keyIcons[j.icon];
            return (
              <motion.li
                key={j.title}
                className="relative"
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease }}
              >
                <span className="absolute -left-16 top-0 grid size-12 place-items-center rounded-2xl bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] text-white shadow-[0_0_0_6px_var(--color-soft),0_14px_28px_-10px_rgba(18,176,230,.9)]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <p className="text-[13px] font-semibold text-brand-deep">{j.year || `Milestone ${i + 1}`}</p>
                <h3 className="mt-1 text-[1.25rem] font-semibold tracking-[-0.01em] text-ink">{j.title}</h3>
                <p className="mt-2 max-w-xl text-[16px] leading-7 text-slate">{j.text}</p>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

function About() {
  return (
    <>
      <Seo title={"About us"} description={"Sedulous SoftTech is an IIT-led software and hardware company in Noida, trusted by Indian Railways, the Income Tax Department and PSUs for over a decade."} image={"/photos/team-group.webp"} />
      {/* 1. Hero */}
      <PageHeader
        image="/photos/team-group.webp"
        crumbs={[{ label: "About" }]}
        title="Engineers who build for the long run"
        intro="An IIT-led software and hardware company in Noida, building for organisations that can't afford downtime."
        aside={<TeamGlance />}
      />
      <Introduction />
      <Story />
      <WhoWeAre />
      <MissionVision />

      {/* 6. Core values */}
      <section className="theme-dark relative overflow-hidden border-y border-line bg-night-2 py-20 sm:py-28 lg:py-32">
        <div aria-hidden="true" className="dots absolute inset-0 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" />
        <div aria-hidden="true" className="absolute -bottom-40 left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
        <Container className="relative">
          <SectionHeading center kicker="Our core values" title="What we hold ourselves to" />
          <SwipeDeck from="sm" grid="sm:grid-cols-2 sm:gap-5 lg:grid-cols-4" label="Our values" className="mt-10 sm:mt-16">
            {values.map((v, i) => (
              <SpotCard key={v.title} icon={valueIcons[i]} title={v.title} text={v.text} />
            ))}
          </SwipeDeck>
        </Container>
      </section>

      {/* 7. Team */}
      <TeamGrid />
      <FounderMessage />
      <Achievements />
      <Journey />
      {/* 12. Call to action: the "Have a project in mind?" card at the top of the footer */}
    </>
  );
}

export default About;

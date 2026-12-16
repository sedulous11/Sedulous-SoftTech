import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { LuGraduationCap, LuArrowUpRight, LuUserPlus } from "react-icons/lu";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./Reveal";
import Tilt from "./Tilt";
import { team } from "../data/site";

const ease = [0.22, 1, 0.36, 1];

/* Large featured card for the company head */
/* glare follows the pointer across the CEO card */
const glare = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`);
  e.currentTarget.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`);
};

/* Large featured card for the company head: a glowing border turns around it, and it tilts toward the pointer */
function LeadCard({ m }) {
  return (
    <Tilt className="h-full rounded-[24px]" max={5}>
    <div onMouseMove={glare} className="group/lead relative h-full overflow-hidden rounded-[24px] p-[2px] shadow-[0_30px_70px_-30px_rgba(22,88,216,.6)]">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2 animate-spin bg-[conic-gradient(from_0deg,transparent_0deg,#2a6ae6_60deg,transparent_120deg,transparent_180deg,#8db0f4_240deg,transparent_300deg)] [animation-duration:7s] motion-reduce:animate-none"
      />
    <div className="theme-dark card group relative h-full min-h-[480px] sm:min-h-[560px] overflow-hidden rounded-[22px]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover/lead:opacity-100"
        style={{ background: "radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.35), transparent 55%)" }}
      />
      <img src={m.photo} alt={m.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,20,40,0)_30%,rgba(9,20,40,.75)_62%,#060a12_100%)]" />
      <span className="absolute left-5 top-5 rounded-full bg-brand px-3.5 py-1.5 text-[12.5px] font-bold text-white">Leadership</span>
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div>
            <p className="font-display text-[1.6rem] font-semibold leading-tight text-white">{m.name}</p>
            <p className="mt-1 text-[15px] font-semibold text-brand-deep">{m.role}</p>
          </div>
          {m.credentials && (
            <span className="flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-[12.5px] font-semibold text-white ring-1 ring-white/15">
              <LuGraduationCap aria-hidden="true" className="size-4" /> {m.credentials}
            </span>
          )}
        </div>
      </div>
    </div>
    </div>
    </Tilt>
  );
}

/*
  Rest of the team as a row of tall portraits (the Tecko team effect): every photo is
  black and white; the one you point at (or tap) widens and turns to colour, and a
  blue name card slides up from the bottom. The first person starts open.
*/
function TeamGallery({ members }) {
  const [active, setActive] = useState(0);
  return (
    <ul className="flex h-[420px] gap-2 sm:h-[560px] sm:gap-3">
      {members.map((m, i) => {
        const on = i === active;
        return (
          <motion.li
            key={m.name}
            variants={{
              hidden: { opacity: 0, x: 60, scale: 0.92 },
              show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.7, ease } },
            }}
            className={`relative min-w-0 basis-0 overflow-hidden rounded-[18px] ${on ? "grow-[6] sm:grow-[3.4]" : "grow"} bg-panel-2 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]`}
          >
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-expanded={on}
              aria-label={m.name}
              className="absolute inset-0 size-full cursor-pointer text-left"
            >
              <img
                src={m.photo}
                alt=""
                loading="lazy"
                className={`absolute inset-0 size-full object-cover object-top transition-[filter,scale] duration-700 ${on ? "scale-100 grayscale-0" : "scale-105 grayscale"}`}
              />
              <span
                className={`absolute inset-x-2.5 bottom-2.5 rounded-[14px] bg-brand px-4 py-3.5 text-white shadow-[0_18px_40px_-16px_rgba(22,88,216,.9)] transition-[translate,opacity] duration-500 sm:inset-x-3 sm:bottom-3 sm:px-5 sm:py-4 ${
                  on ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-[130%] opacity-0"
                }`}
              >
                <span className="block text-[15px] font-semibold leading-tight sm:truncate sm:text-[18px]">{m.name}</span>
                <span className="mt-1 block text-[12px] sm:truncate sm:text-[13px] text-white/80">{m.role || "Sedulous SoftTech"}</span>
              </span>
            </button>
          </motion.li>
        );
      })}
    </ul>
  );
}

function TeamGrid() {
  const reduce = useReducedMotion();
  const lead = team.find((m) => m.lead) ?? team[0];
  const others = team.filter((m) => m !== lead);

  return (
    <section id="team" className="scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          kicker="Our team"
          title="The people behind the systems"
          intro="Led by an IIT Roorkee engineer, our team of developers, designers and project leads builds and supports every project."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[0.95fr_1.25fr]">
          <Reveal y={40} className="h-full">
            <LeadCard m={lead} />
          </Reveal>

          {/* the rest of the team slide in one after another, then work as the portrait gallery */}
          <motion.div
            className="self-stretch"
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } } }}
          >
            <TeamGallery members={others} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* Homepage version: the CEO card beside a short intro, team faces and a link to the full team on About */
export function TeamTeaser() {
  const reduce = useReducedMotion();
  const lead = team.find((m) => m.lead) ?? team[0];
  const others = team.filter((m) => m !== lead);
  return (
    <section className="overflow-hidden py-20 sm:py-24 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            kicker="Our team"
            title="The people behind the systems"
            intro="Led by an IIT Roorkee engineer, our team of developers, designers and project leads builds and supports every project."
          />
          <motion.ul
            className="mt-10 flex -space-x-3"
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
          >
            {others.map((m) => (
              <motion.li
                key={m.name}
                variants={{ hidden: { opacity: 0, x: -16, scale: 0.8 }, show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.5, ease } } }}
                className="transition-transform duration-300 hover:z-10 hover:-translate-y-1.5"
              >
                <img src={m.photo} alt={m.name} title={m.name} loading="lazy" className="size-14 rounded-full object-cover object-top ring-4 ring-night sm:size-16" />
              </motion.li>
            ))}
          </motion.ul>
          <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
            <Link to="/about#team" className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(22,88,216,.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-deep">
              Meet the full team
              <LuArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link to="/careers" className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors duration-300 hover:border-brand/60">
              <LuUserPlus aria-hidden="true" className="size-4 text-brand" /> Join the team
            </Link>
          </div>
        </div>
        <Reveal y={40} className="mx-auto w-full max-w-[460px]">
          <LeadCard m={lead} />
        </Reveal>
      </Container>
    </section>
  );
}

export default TeamGrid;

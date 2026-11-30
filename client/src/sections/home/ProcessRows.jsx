import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { LuCheck, LuSearch, LuPenTool, LuCode, LuRocket } from "react-icons/lu";
import SwipeDeck from "../../components/SwipeDeck";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import Tilt from "../../components/Tilt";
import IconBadge from "../../components/IconBadge";

const steps = [
  {
    icon: LuSearch,
    phase: "Plan",
    title: "Discovery & analysis",
    text: "We understand your goals, users and constraints before writing a line of code.",
    img: "/photos/team-meeting.webp",
    points: ["Requirement workshops", "Workflow study", "Written scope & estimate"],
  },
  {
    icon: LuPenTool,
    phase: "Design",
    title: "Design & architecture",
    text: "Screens, data and hardware planned around your workflow, with clear milestones.",
    img: "/photos/web.webp",
    points: ["Wireframes & UI screens", "System architecture", "Milestone plan"],
  },
  {
    icon: LuCode,
    phase: "Build",
    title: "Development & testing",
    text: "Built in short cycles with a working demo at every milestone, tested on real devices.",
    img: "/photos/developer.webp",
    featured: true,
    points: ["Short sprints with demos", "Real-device testing", "Code reviews"],
  },
  {
    icon: LuRocket,
    phase: "Launch",
    title: "Deployment & support",
    text: "We launch, train your team and stay on for monitoring, fixes and new features.",
    img: "/photos/engineers.webp",
    points: ["Go-live & data migration", "Staff training", "Monitoring & updates"],
  },
];

function StepCard({ s }) {
  const { icon, phase, title, text, img, points, featured } = s;
  return (
    <Tilt className="h-full" max={5}>
      <div
        className={`card group relative flex h-full flex-col overflow-hidden rounded-[18px] border ${
          featured ? "theme-dark border-brand bg-[linear-gradient(160deg,#0b3a52_0%,#050c18_100%)] shadow-[0_30px_60px_-30px_rgba(18,176,230,.8)]" : "border-line bg-panel hover:border-ink/30"
        } transition-colors`}
      >
        <div className="relative h-32 overflow-hidden [@media(max-height:820px)]:h-20">
          <img src={img} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(5,12,24,.75))]" />
          <span className="absolute right-4 top-4 rounded-full bg-[#fff]/90 px-3 py-1 text-[12px] font-bold text-[#0a7fb0] backdrop-blur">{phase}</span>
        </div>
        <div className="relative flex flex-1 flex-col px-6 pb-6">
          <div className="-mt-7">
            <IconBadge icon={icon} />
          </div>
          <h3 className="mt-4 text-[1.2rem] font-semibold leading-snug tracking-[-0.02em] text-ink [@media(max-height:820px)]:mt-3">{title}</h3>
          <p className="mt-2 text-[14.5px] leading-6 text-slate">{text}</p>
          <ul className="mt-auto space-y-2.5 border-t border-line pt-5 [&]:mt-5 [@media(max-height:820px)]:space-y-2 [@media(max-height:820px)]:pt-4 [@media(max-height:820px)]:[&]:mt-4">
            {points.map((pt) => (
              <li key={pt} className="flex gap-2.5 text-[14px] text-ink">
                <span className="mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full bg-brand text-white">
                  <LuCheck aria-hidden="true" className="size-3" />
                </span>
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Tilt>
  );
}

const heading = (
  <SectionHeading
    center
    kicker="Our process"
    title="How we bring ideas to life"
    intro="Four clear stages, with a working demo at every milestone so you always see progress."
  />
);

const STEP = 90; // each card starts this much lower than the one before it (px)

function StaircaseCard({ s, i, lift }) {
  const y = useTransform(lift, (v) => v * i * STEP);
  const opacity = useTransform(lift, (v) => 1 - v * i * 0.16);
  return (
    <motion.div style={{ y, opacity }} className="h-full">
      <StepCard s={s} />
    </motion.div>
  );
}

/*
  Desktop: the section pins while the four stage cards, which start as a staircase
  (each lower and fainter than the last), rise until they line up.
*/
function StaircaseScroll() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const lift = useTransform(progress, [0, 0.8], [1, 0], { clamp: true });
  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: "200vh" }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-10 pt-24">
        <Container className="w-full">
          {/* on short laptop screens the intro line is dropped so the cards fit */}
          <div className="[@media(max-height:820px)]:[&_p]:hidden">{heading}</div>
          <div className="mt-14 grid grid-cols-4 items-stretch gap-5 [@media(max-height:820px)]:mt-8">
            {steps.map((s, i) => (
              <StaircaseCard key={s.title} s={s} i={i} lift={lift} />
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}

/* Phones, tablets and reduced motion: a normal grid that rises into view */
function CardList({ always = false }) {
  return (
    <div className={always ? "py-20 sm:py-28 lg:py-32" : "py-20 sm:py-24 lg:hidden"}>
      <Container>
        {heading}
        <SwipeDeck from="sm" grid="sm:grid-cols-2 sm:gap-6 lg:grid-cols-4" label="Our process" className="mt-10 sm:mt-14">
          {steps.map((s) => (
            <StepCard key={s.title} s={s} />
          ))}
        </SwipeDeck>
      </Container>
    </div>
  );
}

function ProcessRows() {
  const reduce = useReducedMotion();
  return (
    <section className="border-t border-line">
      {reduce ? (
        <CardList always />
      ) : (
        <>
          <StaircaseScroll />
          <CardList />
        </>
      )}
    </section>
  );
}

export default ProcessRows;

import { LuCheck, LuFileCheck, LuUsers, LuClock } from "react-icons/lu";
import SwipeDeck from "../../components/SwipeDeck";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import Button from "../../components/Button";
import Tilt from "../../components/Tilt";
import IconBadge from "../../components/IconBadge";
import EngageArt from "../../components/art/EngageArt";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const models = [
  {
    icon: LuFileCheck,
    art: "fixed",
    title: "Fixed-scope project",
    best: "Best for websites and well-defined apps",
    points: ["Agreed scope, price and timeline", "Milestone-based payments", "Support period included"],
  },
  {
    icon: LuUsers,
    art: "team",
    title: "Dedicated team",
    best: "Best for long-running products",
    featured: true,
    points: ["Your own developers, designers and QA", "Daily updates and weekly demos", "Scale the team up or down monthly"],
  },
  {
    icon: LuClock,
    art: "time",
    title: "Time & material",
    best: "Best for evolving or R&D work",
    points: ["Pay for hours actually worked", "Change priorities any time", "Detailed timesheets and reports"],
  },
];

function ModelCard({ m }) {
  const { icon: Icon, art, title, best, points, featured } = m;
  return (
    <Tilt className="h-full" max={5}>
      <div
        className={`card group relative flex h-full flex-col rounded-[18px] border p-8 [@media(max-height:820px)]:p-6 ${
          featured ? "theme-dark border-brand bg-[linear-gradient(160deg,#0b3a52_0%,#070f1f_100%)] shadow-[0_30px_60px_-30px_rgba(22,88,216,.8)]" : "border-line bg-panel hover:border-ink/30"
        } transition-colors`}
      >
        {featured && (
          <span className="absolute -top-3.5 left-8 rounded-full bg-brand px-3.5 py-1 text-[12.5px] font-bold text-white">Most popular</span>
        )}
        <EngageArt kind={art} className="absolute right-6 top-7 w-[104px]" />
        <IconBadge icon={Icon} />
        <h3 className="mt-6 text-[1.4rem] font-semibold tracking-[-0.02em] text-ink [@media(max-height:820px)]:mt-4">{title}</h3>
        <p className="mt-1.5 text-[14.5px] text-slate">{best}</p>
        <ul className="mt-6 space-y-3 border-t border-line pt-6 [@media(max-height:820px)]:mt-4 [@media(max-height:820px)]:pt-4">
          {points.map((pt) => (
            <li key={pt} className="flex gap-3 text-[15px] text-ink">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                <LuCheck aria-hidden="true" className="size-3" />
              </span>
              {pt}
            </li>
          ))}
        </ul>
        <Button to="/contact" variant={featured ? "primary" : "outline"} arrow className="mt-auto self-start [&]:mt-8 [@media(max-height:820px)]:[&]:mt-5">
          Get a quote
        </Button>
      </div>
    </Tilt>
  );
}

const heading = (
  <SectionHeading
    kicker="Ways to work with us"
    title="Flexible engagement models"
    intro="Choose the model that fits your budget and how sure you are of the scope. You can switch later."
  />
);

const STEP = 64; // each card starts this much lower than the one before it (px)

function StaircaseCard({ m, i, lift }) {
  const y = useTransform(lift, (v) => v * i * STEP);
  const opacity = useTransform(lift, (v) => 1 - v * i * 0.18);
  return (
    <motion.div style={{ y, opacity }} className="h-full">
      <ModelCard m={m} />
    </motion.div>
  );
}

/*
  Desktop: the section pins while the three cards, which start as a staircase
  (each lower and fainter than the last), rise until they line up.
*/
function StaircaseScroll() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const lift = useTransform(progress, [0, 0.8], [1, 0], { clamp: true });
  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: "190vh" }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-10 pt-24 [mask-image:linear-gradient(180deg,#000_88%,transparent)]">
        <Container className="w-full">
          {/* on short laptop screens the intro line is dropped so the cards fit */}
          <div className="[@media(max-height:820px)]:[&_p]:hidden">{heading}</div>
          <div className="mt-14 grid grid-cols-3 items-stretch gap-6 [@media(max-height:820px)]:mt-8">
            {models.map((m, i) => (
              <StaircaseCard key={m.title} m={m} i={i} lift={lift} />
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}

/* Phones, tablets and reduced motion: a normal stack that rises into view */
function CardList({ always = false }) {
  return (
    <div className={always ? "py-20 sm:py-28 lg:py-32" : "py-20 sm:py-24 lg:hidden"}>
      <Container>
        {heading}
        <SwipeDeck from="lg" grid="lg:grid-cols-3 lg:gap-6" label="Engagement models" className="mt-10 sm:mt-14">
          {models.map((m) => (
            <ModelCard key={m.title} m={m} />
          ))}
        </SwipeDeck>
      </Container>
    </div>
  );
}

function EngagementModels() {
  const reduce = useReducedMotion();
  return (
    <section className="theme-dark border-y border-line bg-night-2">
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

export default EngagementModels;

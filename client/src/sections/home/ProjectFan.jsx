import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuCircleCheck, LuTrainFront, LuHeartPulse, LuUsers } from "react-icons/lu";
import Container from "../../components/Container";
import FillText from "../../components/FillText";
import { Phone, Laptop } from "../../components/Devices";
import { projects } from "../../data/site";
import useHoverPause from "../../lib/useHoverPause";

/* Pastel card colours, as on appinventiv.com's case-study fan */
const categoryIcon = { Railways: LuTrainFront, Healthcare: LuHeartPulse, Workforce: LuUsers };

/* Cool brand-toned cards (cyan, ice, sea-green) instead of pastels */
const tints = ["#e7eefb", "#eeeeea", "#eeeeea", "#e9e9e4", "#f1f1ed"];

function Card({ p, tint, active }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[18px] p-7 text-[#0c1a34]" style={{ background: tint }}>
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-lg bg-[#0c1a34] text-[#2a6ae6]">
          {(() => {
            const Icon = categoryIcon[p.category] || LuUsers;
            return <Icon aria-hidden="true" className="size-5" />;
          })()}
        </span>
        <div>
          <h3 className="text-[1.25rem] font-bold leading-tight text-[#0c1a34]">{p.title}</h3>
          <p className="text-[12.5px] font-medium text-[#0c1a34]/60">{p.category}</p>
        </div>
      </div>
      <p className="mt-4 text-[14.5px] leading-6 text-[#0c1a34]/80">{p.text}</p>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {p.highlights.slice(0, 2).map((h) => (
          <li key={h} className="flex gap-2 text-[13px] font-semibold leading-5">
            <LuCircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {h}
          </li>
        ))}
      </ul>
      <div className="relative mt-5 flex flex-1 items-end justify-center overflow-hidden rounded-[14px] bg-[#0c1a34] px-6 pt-6">
        {p.web ? (
          <div className="w-[96%] translate-y-[8%]">
            <Laptop src={p.web} alt={`${p.title} web app`} />
          </div>
        ) : (
          <div className="flex items-end gap-3">
            {p.screens.slice(0, 2).map((src, i) => (
              <div key={src} className={`w-[104px] ${i ? "translate-y-[22%] rotate-6" : "translate-y-[12%] -rotate-6"}`}>
                <Phone src={src} alt={`${p.title} screen ${i + 1}`} />
              </div>
            ))}
          </div>
        )}
      </div>
      {active && (
        <Link to="/portfolio" className="mt-5 inline-flex items-center gap-1.5 self-start rounded-lg bg-[#0c1a34] px-5 py-2.5 text-[14px] font-semibold text-white">
          View success story <LuArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </article>
  );
}

function ProjectFan() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [wide, setWide] = useState(true);
  const n = projects.length;
  const go = (d) => setActive((a) => (a + d + n) % n);
  const { paused: pointing, bind: hover } = useHoverPause();
  const [dragging, setDragging] = useState(false);
  const paused = pointing || dragging;
  const AUTOPLAY_MS = 3000;

  // auto-advance every 3 seconds; restarts whenever the active card changes
  useEffect(() => {
    if (reduce || paused) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [active, paused, reduce, n]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const set = () => setWide(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const spread = wide ? 300 : 250;

  return (
    <section
      className="relative overflow-hidden bg-night py-20 sm:py-28 lg:py-36"
    >
      <Container>
        <FillText
          text="Innovation, engineered by Sedulous"
          className="text-[2.1rem] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[2.5rem]"
        />

        <div className="mt-10 flex items-center justify-center gap-3" {...hover}>
          <button type="button" aria-label="Previous project" onClick={() => go(-1)} className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/25 text-ink transition hover:bg-ink hover:text-night">
            <LuArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <div role="tablist" aria-label="Projects" className="no-scrollbar flex gap-2 overflow-x-auto">
            {projects.map((p, idx) => (
              <button
                key={p.slug}
                role="tab"
                type="button"
                aria-selected={idx === active}
                onClick={() => setActive(idx)}
                className={`relative shrink-0 overflow-hidden rounded-md px-4 py-2 text-[14.5px] font-semibold transition-colors duration-300 ${
                  idx === active ? "bg-ink text-night" : "bg-ink/[.07] text-ink hover:bg-ink/15"
                }`}
              >
                <span className="relative">{p.title}</span>
                {idx === active && !reduce && (
                  <motion.span
                    key={`${active}-${paused}`}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-brand"
                    initial={{ scaleX: paused ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                  />
                )}
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next project" onClick={() => go(1)} className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/25 text-ink transition hover:bg-ink hover:text-night">
            <LuArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </Container>

      {/* fanned cards */}
      <Container>
      <div className="relative mt-14 h-[600px] overflow-hidden rounded-[18px] border border-line bg-[radial-gradient(60%_70%_at_50%_30%,rgba(22,88,216,.14),transparent_70%)] pt-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] [perspective:1600px]">
        {projects.map((p, idx) => {
          let off = idx - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          return (
            <motion.div
              key={p.slug}
              className="absolute left-1/2 top-6 h-[540px] w-[320px] cursor-pointer sm:w-[360px]"
              style={{ zIndex: 10 - abs, marginLeft: wide ? -180 : -160 }}
              animate={{
                x: off * spread,
                y: abs * 26,
                rotate: off * 4,
                scale: 1 - abs * 0.08,
                opacity: abs > 2 ? 0 : abs === 2 ? 0.45 : 1,
              }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 22 }}
              onClick={() => off !== 0 && setActive(idx)}
              drag={off === 0 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragStart={() => setDragging(true)}
              onDragEnd={(_, info) => {
                setDragging(false);
                if (info.offset.x < -80) go(1);
                if (info.offset.x > 80) go(-1);
              }}
              aria-hidden={off !== 0}
              {...(off === 0 ? hover : {})}
            >
              <Card p={p} tint={tints[idx % tints.length]} active={off === 0} />
            </motion.div>
          );
        })}
      </div>
      </Container>
    </section>
  );
}

export default ProjectFan;

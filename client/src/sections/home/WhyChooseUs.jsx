import { useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { LuGraduationCap, LuLayers, LuShieldCheck, LuTimer, LuHeadset, LuIndianRupee, LuChevronDown } from "react-icons/lu";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import MorphParticles from "../../components/art/MorphParticles";

const reasons = [
  { icon: LuGraduationCap, title: "IIT-led engineering", text: "Senior engineers with Microsoft and IBM experience lead and review every project.", tag: "Senior review" },
  { icon: LuLayers, title: "Hardware to cloud", text: "Devices, apps, backend and dashboards built by one accountable team — no hand-offs.", tag: "One team" },
  { icon: LuShieldCheck, title: "Proven with government", text: "Systems delivered for Indian Railways divisions, the Income Tax Department and PSUs.", tag: "Railways & PSUs" },
  { icon: LuTimer, title: "Demo at every milestone", text: "Short build cycles with a working demo, so you always see real progress.", tag: "Regular demos" },
  { icon: LuIndianRupee, title: "Transparent pricing", text: "A written scope and estimate before we start, with no surprise costs later.", tag: "Fixed quotes" },
  { icon: LuHeadset, title: "Support after launch", text: "Monitoring, fixes and new features for as long as your system is in use.", tag: "Ongoing care" },
];

const DURATION = 4200; // ms each reason stays active
const R = 40; // orbit radius in % of the hub

/* node position on the orbit, in the hub's 0–100 coordinate space */
const pos = (i) => {
  const a = ((i * 60 - 90) * Math.PI) / 180;
  return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) };
};

/*
  Hub: the company at the centre, six reasons orbiting it. The active reason's
  spoke lights up and a signal dot runs from the centre out to it.
*/
function Hub({ active, onPick, reduce }) {
  const p = pos(active);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[460px]">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" fill="none">
        <motion.circle
          cx="50" cy="50" r="48"
          className="stroke-brand/40" strokeWidth=".35" strokeDasharray=".6 2.2"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
        <circle cx="50" cy="50" r={R} className="stroke-line" strokeWidth=".4" />
        <circle cx="50" cy="50" r="26" className="stroke-line" strokeWidth=".3" strokeDasharray="1 1.6" />
        {reasons.map((_, i) => {
          const q = pos(i);
          return <line key={i} x1="50" y1="50" x2={q.x} y2={q.y} className="stroke-line" strokeWidth=".3" />;
        })}
        {/* active spoke */}
        <motion.line
          key={`spoke-${active}`}
          x1="50" y1="50" x2={p.x} y2={p.y}
          className="stroke-brand" strokeWidth=".7" strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        {!reduce && (
          <circle key={`dot-${active}`} r="1.3" className="fill-brand">
            <animateMotion dur="1.4s" repeatCount="indefinite" path={`M50 50 L${p.x} ${p.y}`} />
          </circle>
        )}
      </svg>

      {/* centre */}
      <div className="absolute left-1/2 top-1/2 grid size-[36%] -translate-x-1/2 -translate-y-1/2 place-items-center">
        {!reduce &&
          [0, 1].map((k) => (
            <motion.span
              key={k}
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-brand/50"
              animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: k * 1.4, ease: "easeOut" }}
            />
          ))}
        <div className="relative grid size-full place-items-center rounded-full border border-line bg-panel shadow-[0_24px_60px_-20px_rgba(18,176,230,.55)]">
          <div className="flex flex-col items-center px-3 text-center">
            <MorphParticles icons={reasons.map((r) => r.icon)} active={active} className="size-[96px] sm:size-[124px]" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mt-0.5 text-[11.5px] font-semibold leading-tight text-brand-deep sm:text-[13px]"
              >
                {reasons[active].tag}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* orbit nodes */}
      {reasons.map(({ icon: Icon, title }, i) => {
        const q = pos(i);
        const on = i === active;
        return (
          <button
            key={title}
            type="button"
            onClick={() => onPick(i)}
            aria-label={title}
            aria-pressed={on}
            style={{ left: `${q.x}%`, top: `${q.y}%` }}
            className={`absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border transition-all duration-500 sm:size-14 ${
              on
                ? "scale-110 border-transparent bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] text-white shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-brand)_20%,transparent),0_14px_30px_-10px_rgba(18,176,230,.9)]"
                : "border-line bg-panel text-brand-deep hover:border-brand/60"
            }`}
          >
            <Icon aria-hidden="true" className="size-5 sm:size-6" />
          </button>
        );
      })}
    </div>
  );
}

function WhyChooseUs() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);

  // auto-advance while visible and not hovered
  useAnimationFrame((_, delta) => {
    if (reduce || paused || !inView) return;
    const next = progress.get() + delta / DURATION;
    if (next >= 1) {
      progress.set(0);
      setActive((a) => (a + 1) % reasons.length);
    } else progress.set(next);
  });

  const pick = (i) => {
    progress.set(0);
    setActive(i);
  };

  return (
    <section ref={ref} className="theme-dark relative overflow-hidden border-y border-line bg-night-2 py-20 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="dots absolute inset-0 [mask-image:radial-gradient(60%_50%_at_50%_0%,#000,transparent)]" />
      <Container className="relative">
        <SectionHeading
          center
          kicker="Why Sedulous"
          title="Why organisations choose to build with us"
          intro="Six reasons railway divisions, hospitals and businesses keep coming back."
        />

        <div
          className="mt-12 grid items-center gap-10 sm:mt-16 md:grid-cols-2 lg:gap-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Hub active={active} onPick={pick} reduce={reduce} />

          <ol className="border-t border-line">
            {reasons.map(({ icon: Icon, title, text, tag }, i) => {
              const on = i === active;
              return (
                <li key={title} className="relative border-b border-line">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-expanded={on}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    {/* bullet: hollow ring, fills and glows when active */}
                    <span
                      aria-hidden="true"
                      className={`size-2.5 shrink-0 rounded-full border-2 transition-all duration-500 ${
                        on ? "border-brand bg-brand shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-brand)_20%,transparent)]" : "border-slate/60"
                      }`}
                    />
                    <Icon aria-hidden="true" className={`size-5 shrink-0 transition-colors ${on ? "text-brand" : "text-slate"}`} />
                    <span className={`flex-1 text-[1.12rem] font-semibold transition-colors sm:text-[1.2rem] ${on ? "text-ink" : "text-ink/65 hover:text-ink"}`}>
                      {title}
                    </span>
                    <LuChevronDown aria-hidden="true" className={`size-5 text-slate transition-transform duration-300 ${on ? "rotate-180 text-brand" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-3 pb-6 pl-[3.9rem] sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                          <p className="text-[15.5px] leading-7 text-slate">{text}</p>
                          <span className="w-max shrink-0 rounded-full border border-line bg-night px-3 py-1 text-[12.5px] font-semibold text-brand-deep">{tag}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {/* time left before the next reason */}
                  {on && !reduce && (
                    <motion.span
                      aria-hidden="true"
                      style={{ scaleX: progress }}
                      className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-brand"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUs;

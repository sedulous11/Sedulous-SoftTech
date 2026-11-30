import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Container from "../../components/Container";
import Button from "../../components/Button";
import Grain from "../../components/Grain";
import ParticleGlobe from "../../components/art/ParticleGlobe";

const scenes = [
  { src: "/photos/hero-train.webp", pos: "object-[65%_center]" },
  { src: "/photos/engineers.webp", pos: "object-center" },
  { src: "/photos/office.webp", pos: "object-center" },
];
const ease = [0.22, 1, 0.36, 1];
const headline = ["Engineering", "the", "systems"];
/* the coloured end of the headline rolls through who relies on these systems */
const phrases = ["India runs on", "railways run on", "hospitals run on", "businesses run on"];

/* One word of the kinetic headline: slides up from below its own clipping line */
function Word({ children, delay, reduce }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
      <motion.span
        className="inline-block"
        initial={reduce ? false : { y: "110%", rotate: 6, opacity: 0 }}
        animate={{ y: "0%", rotate: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}


/* "India runs on" types in like the rest of the headline, then flips to the next phrase every few seconds */
function RollingPhrase({ reduce }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => setI((n) => (n + 1) % phrases.length), 3200);
    }, 2600);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [reduce]);
  const first = phrases[0].split(" ");
  return (
    <span className="relative inline-grid whitespace-nowrap text-brand [perspective:600px]">
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">{phrases[i]}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          className="col-start-1 row-start-1 origin-bottom"
          initial={{ y: "70%", rotateX: -80, opacity: 0 }}
          animate={{ y: "0%", rotateX: 0, opacity: 1 }}
          exit={{ y: "-60%", rotateX: 70, opacity: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          {i === 0
            ? first.map((w, n) => (
                <Word key={n} delay={0.15 + (headline.length + n) * 0.08} reduce={reduce}>
                  {w}
                  {n < first.length - 1 ? "\u00a0" : ""}
                </Word>
              ))
            : phrases[i]}
        </motion.span>
      </AnimatePresence>
      <svg aria-hidden="true" viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-brand/70">
        <motion.path
          d="M2 9 C 80 2, 200 2, 298 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.15 + (headline.length + first.length) * 0.08 + 0.3, ease }}
        />
      </svg>
    </span>
  );
}

/* Cinematic full-screen hero: slow crossfading photos like a background film */
function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % scenes.length), 6500);
    return () => clearInterval(id);
  }, [reduce]);

  const rise = (delay) =>
    reduce ? {} : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay, ease } };

  return (
    <section className="theme-dark relative flex min-h-[100svh] items-end overflow-hidden bg-night">
      <AnimatePresence initial={false}>
        <motion.img
          key={scenes[i].src}
          src={scenes[i].src}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.8 }, scale: { duration: 8, ease: "linear" } }}
          className={`absolute inset-0 h-full w-full object-cover ${scenes[i].pos}`}
        />
      </AnimatePresence>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.88)_0%,rgba(0,0,0,.55)_50%,rgba(0,0,0,.25)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night to-transparent" />
      <div aria-hidden="true" className="infinite-grid" />
      <Grain />
      {/* soft light beam from the top-left corner */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[140%] w-[420px] rotate-[28deg] bg-[linear-gradient(180deg,rgba(18,176,230,.38),rgba(18,176,230,0)_70%)] blur-3xl" />
      {/* dot globe on the right; ripples under the pointer */}
      <div aria-hidden="true" className="absolute right-[2%] top-[6%] hidden size-[min(44vw,600px)] lg:block">
        <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(closest-side,rgba(3,10,22,.85),rgba(3,10,22,.45)_70%,transparent)]" />
        <div className="absolute inset-[22%] rounded-full bg-brand/30 blur-[80px]" />
        <ParticleGlobe className="relative size-full" />
      </div>

      <Container className="relative grid w-full gap-12 pb-16 pt-40 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:pb-20">
        <div>
          <motion.p {...rise(0.05)} className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-3.5 py-1.5 text-[13px] font-semibold text-[#4ade80] backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-[#22c55e]" />
            </span>
            Now taking new projects
          </motion.p>
          {/* kinetic headline: each word rises out of a mask, then the underline draws */}
          <h1 aria-label="Engineering the systems India runs on" className="max-w-3xl text-[2.4rem] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[3.4rem] lg:text-[3.9rem]">
            {headline.map((w, n) => (
              <Word key={n} delay={0.15 + n * 0.08} reduce={reduce}>
                {w}
              </Word>
            )).flatMap((el) => [el, " "])}
            <RollingPhrase reduce={reduce} />
          </h1>
          <motion.p {...rise(0.25)} className="mt-6 max-w-xl text-[17px] leading-8 text-white/80">
            Sedulous SoftTech builds secure web platforms, mobile apps, IoT devices and AI for Indian
            Railways, government departments, PSUs and growing businesses — from strategy to systems
            running in the field.
          </motion.p>
          <motion.div {...rise(0.4)} className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
            <Button to="/contact" arrow magnetic shine>
              Consult our engineering team
            </Button>
            <Button to="/portfolio" variant="on-photo" magnetic>
              See our work
            </Button>
          </motion.div>
        </div>

      </Container>

      {/* scene indicator */}
      <div className="absolute bottom-6 right-6 hidden gap-1.5 sm:flex" aria-hidden="true">
        {scenes.map((s, n) => (
          <span key={s.src} className={`h-1 rounded-full transition-all duration-700 ${n === i ? "w-8 bg-white" : "w-3 bg-white/30"}`} />
        ))}
      </div>
    </section>
  );
}

export default Hero;

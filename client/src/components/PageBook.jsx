import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

/*
  Cards that turn like pages in a book (the CupidCoder Projects animation).
  - Opening: when the row scrolls into view, the pages arrive one by one.
  - Every few seconds the left page turns over the spine and a new one swings in from the right.
  - Each landing page gets a spine shadow, a light sweep and a glowing page edge.
  - Drag/swipe or use the arrows and dots; hover, focus or leaving the screen pauses it.
  No countdown bar (the site avoids progress bars).
*/
const GAP = 24;
const AUTOPLAY_MS = 4600;
const EASE = [0.22, 1, 0.36, 1];
const mod = (a, n) => ((a % n) + n) % n;

function usePerView() {
  const get = () => (typeof window === "undefined" ? 2 : window.innerWidth >= 768 ? 2 : 1);
  const [v, setV] = useState(get);
  useEffect(() => {
    const on = () => setV(get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return v;
}

const pageVariants = {
  enter: ({ dir, from }) => ({
    x: dir > 0 ? `${from * 100 + 25}%` : "-115%",
    rotateY: dir > 0 ? -105 : 105,
    rotateZ: dir > 0 ? 2 : -2,
    opacity: 0,
    scale: 0.92,
    transformOrigin: dir > 0 ? "0% 50%" : "100% 50%",
  }),
  center: ({ dir }) => ({
    x: "0%",
    rotateY: 0,
    rotateZ: 0,
    opacity: 1,
    scale: 1,
    transformOrigin: dir > 0 ? "0% 50%" : "100% 50%",
    transition: {
      x: { duration: 1.15, ease: EASE },
      rotateY: { duration: 1.3, ease: EASE, delay: 0.1 },
      rotateZ: { duration: 1.2, ease: EASE },
      scale: { duration: 1.1, ease: EASE },
      opacity: { duration: 0.35 },
    },
  }),
  exit: ({ dir }) => ({
    x: dir > 0 ? "-30%" : "30%",
    rotateY: dir > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.9,
    zIndex: 5,
    transformOrigin: dir > 0 ? "0% 50%" : "100% 50%",
    transition: { duration: 0.85, ease: [0.55, 0, 0.45, 1], opacity: { duration: 0.4, delay: 0.12 } },
  }),
};

/* paper effects around one card */
function Page({ children }) {
  return (
    <div className="relative h-full overflow-hidden rounded-[18px] [backface-visibility:hidden]">
      {children}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black/45 to-transparent"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0.12 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[rgba(18,176,230,.18)] to-transparent"
        initial={{ left: "-60%" }}
        animate={{ left: "130%" }}
        transition={{ duration: 1.4, delay: 0.35, ease: "easeInOut" }}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-4 right-0 z-10 w-[3px] rounded-l bg-gradient-to-b from-transparent via-brand/45 to-transparent" />
    </div>
  );
}

function PageBook({ items, render, getKey, label = "Showcase" }) {
  const reduce = useReducedMotion();
  const n = items.length;
  const perView = Math.min(usePerView(), n);
  const stage = useRef(null);
  const inView = useInView(stage, { amount: 0.25 });
  const seen = useInView(stage, { amount: 0.3, once: true });
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [revealed, setRevealed] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const dragX = useRef(null);

  // opening: pages arrive one by one
  useEffect(() => {
    if (!seen || reduce || revealed >= perView) return;
    const id = setTimeout(() => setRevealed((r) => r + 1), revealed === 0 ? 150 : 750);
    return () => clearTimeout(id);
  }, [seen, reduce, revealed, perView]);

  const opening = revealed < perView;
  const canTurn = n > perView;
  const paused = hovering || focused || !inView || opening || !canTurn;

  const turn = useCallback(
    (d) => {
      if (!canTurn) return;
      setDir(d);
      setStep((s) => s + d);
    },
    [canTurn],
  );

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => turn(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [paused, reduce, step, turn]);

  const goTo = (i) => {
    const cur = mod(step, n);
    if (i === cur) return;
    const fwd = mod(i - cur, n);
    const d = fwd <= n / 2 ? fwd : fwd - n;
    setDir(Math.sign(d));
    setStep((s) => s + d);
  };

  if (reduce || !canTurn)
    return (
      <div className={`grid gap-6 ${perView > 1 || n > 1 ? "md:grid-cols-2" : ""}`}>
        {items.map((it) => (
          <div key={getKey(it)}>{render(it)}</div>
        ))}
      </div>
    );

  const visible = Math.min(revealed, perView);
  const pages = Array.from({ length: visible }, (_, slot) => {
    const k = step + slot;
    return { k, slot, i: mod(k, n) };
  });
  const first = mod(step, n);
  const basis = `calc((100% - ${(perView - 1) * GAP}px) / ${perView})`;

  return (
    <div
      ref={stage}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onPointerDown={(e) => (dragX.current = e.clientX)}
      onPointerUp={(e) => {
        if (dragX.current == null) return;
        const dx = e.clientX - dragX.current;
        dragX.current = null;
        if (Math.abs(dx) > 60) turn(dx < 0 ? 1 : -1);
      }}
      className="relative touch-pan-y [perspective:2200px]"
    >
      {/* spine glow on the left, light floor underneath */}
      <span aria-hidden="true" className="absolute -left-3 bottom-6 top-6 hidden w-px bg-gradient-to-b from-transparent via-brand/70 to-transparent shadow-[0_0_18px_2px_rgba(18,176,230,.45)] md:block" />
      <span aria-hidden="true" className="absolute -bottom-6 left-[5%] right-[5%] h-10 rounded-[50%] bg-brand/15 blur-2xl" />

      <div className="relative flex min-h-[600px] [transform-style:preserve-3d]" style={{ gap: GAP }}>
        <AnimatePresence initial={false} mode="popLayout" custom={{ dir, from: 1 }}>
          {pages.map(({ k, slot, i }) => (
            <motion.div
              key={k}
              layout
              custom={{ dir, from: opening ? perView - slot : 1 }}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ layout: { duration: 1.1, ease: EASE } }}
              className="relative [transform-style:preserve-3d] [will-change:transform]"
              style={{ flex: `0 0 ${basis}` }}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
            >
              <Page>{render(items[i])}</Page>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="relative mt-10 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => turn(-1)}
          aria-label="Previous"
          className="grid size-10 place-items-center rounded-full border border-line bg-panel text-ink transition-colors hover:border-brand hover:text-brand-deep"
        >
          <LuChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <div className="flex items-center gap-2">
          {items.map((it, i) => {
            const onPage = mod(i - first, n) < perView;
            return (
              <button
                key={getKey(it)}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show item ${i + 1}`}
                aria-current={i === first ? "true" : undefined}
                className={`relative h-2 rounded-full transition-all duration-500 after:absolute after:-inset-x-1.5 after:-inset-y-4 after:content-[''] ${
                  i === first ? "w-8 bg-brand" : onPage ? "w-2 bg-brand/50" : "w-2 bg-slate/30 hover:bg-slate/60"
                }`}
              />
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => turn(1)}
          aria-label="Next"
          className="grid size-10 place-items-center rounded-full border border-line bg-panel text-ink transition-colors hover:border-brand hover:text-brand-deep"
        >
          <LuChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}

export default PageBook;

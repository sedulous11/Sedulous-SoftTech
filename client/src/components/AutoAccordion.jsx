import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

/*
  The Why Sedulous list as a reusable piece: one item open at a time, moving to
  the next on its own with a cyan bar showing the time left. Pauses on hover and
  when off screen. `children(active)` renders the visual that goes with it.
*/
function AutoAccordion({ items, duration = 5000, children, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (reduce || paused || !inView) return;
    const next = progress.get() + delta / duration;
    if (next >= 1) {
      progress.set(0);
      setActive((a) => (a + 1) % items.length);
    } else progress.set(next);
  });

  const pick = (i) => {
    progress.set(0);
    setActive(i);
  };

  return (
    <div
      ref={ref}
      className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {children?.(active, pick)}
      <ol className="border-t border-line">
        {items.map(({ title, text, icon: Icon }, i) => {
          const on = i === active;
          return (
            <li key={title} className="relative border-b border-line">
              <button type="button" onClick={() => pick(i)} aria-expanded={on} className="flex w-full items-center gap-4 py-5 text-left">
                <span
                  aria-hidden="true"
                  className={`size-2.5 shrink-0 rounded-full border-2 transition-all duration-500 ${
                    on ? "border-brand bg-brand shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-brand)_20%,transparent)]" : "border-slate/60"
                  }`}
                />
                {Icon && <Icon aria-hidden="true" className={`size-5 shrink-0 transition-colors ${on ? "text-brand" : "text-slate"}`} />}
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
                    <p className={`pb-6 text-[15.5px] leading-7 text-slate ${Icon ? "pl-[3.9rem]" : "pl-[1.6rem]"}`}>{text}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              {on && !reduce && (
                <motion.span aria-hidden="true" style={{ scaleX: progress }} className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-brand" />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default AutoAccordion;

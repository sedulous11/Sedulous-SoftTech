import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";

/*
  A faint dotted trace in the left gutter of the homepage that fills in as you
  scroll, like a signal running along a circuit. Only on wide screens, where
  there is a gutter for it.
*/
function PageThread() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });
  const top = useTransform(progress, (v) => `${v * 100}%`);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[calc(50%-600px)] hidden w-[2px] xl:block">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,var(--color-line)_0_3px,transparent_3px_11px)]" />
      {!reduce && (
        <>
          <motion.div
            style={{ scaleY: progress }}
            className="absolute inset-0 origin-top bg-[repeating-linear-gradient(to_bottom,var(--color-brand)_0_3px,transparent_3px_11px)] opacity-50"
          />
          <motion.span
            style={{ top }}
            className="absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-brand)_25%,transparent),0_0_14px_var(--color-brand)]"
          />
        </>
      )}
    </div>
  );
}

export default PageThread;

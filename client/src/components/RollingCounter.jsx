import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/*
  "150+" rolls into place like a slot machine: each digit is a column of
  0–9 (twice over) that spins down and stops on the right number.
*/
const DIGITS = [..."01234567890123456789"];
const PITCH = 1.8; // 1em digit + 0.8em gap

function Column({ d, i, go }) {
  const stop = 10 + Number(d); // land in the second run so it spins a full turn
  // Each digit sits PITCH em below the previous one, so tall serif figures
  // (Playfair) never peek into the window of the digit next to them. The
  // window is padded by 0.3em above and below with matching negative margins,
  // so the number keeps its place in the line.
  return (
    <span className="relative -my-[0.3em] inline-block overflow-hidden py-[0.3em] align-top leading-none">
      <span className="invisible block h-[1em]">{d}</span>
      <motion.span
        className="absolute left-1/2 top-[0.3em] flex -translate-x-1/2 flex-col items-center"
        initial={{ y: "0em" }}
        animate={go ? { y: `-${stop * PITCH}em` } : { y: "0em" }}
        transition={{ duration: 1.6 + i * 0.35, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
      >
        {DIGITS.map((n, k) => (
          <span key={k} className="mb-[0.8em] block h-[1em] leading-none">{n}</span>
        ))}
      </motion.span>
    </span>
  );
}

function RollingCounter({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const digits = value.match(/^\d+/)?.[0] ?? "";
  const suffix = value.slice(digits.length);
  if (reduce) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} aria-label={value} className={`inline-flex ${className}`}>
      <span aria-hidden="true" className="inline-flex">
        {[...digits].map((d, i) => <Column key={i} d={d} i={i} go={inView} />)}
      </span>
      <span aria-hidden="true" data-suffix="">{suffix}</span>
    </span>
  );
}

export default RollingCounter;

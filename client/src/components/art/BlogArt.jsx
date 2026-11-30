import { motion, useReducedMotion } from "framer-motion";
import { draw, viewProps } from "./draw";

/* Open notebook with a turning page, a pen writing and floating idea doodles */
function BlogArt({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg viewBox="0 0 230 130" aria-hidden="true" className={`h-auto overflow-visible ${className}`} {...viewProps(reduce)}>
      {/* pages */}
      <motion.path variants={draw(0)} d="M115 40 q-40 -12 -80 0 v72 q40 -12 80 0 z" className="fill-panel stroke-brand" strokeWidth="2" />
      <motion.path variants={draw(0.2)} d="M115 40 q40 -12 80 0 v72 q-40 -12 -80 0 z" className="fill-panel stroke-brand" strokeWidth="2" />
      <motion.path variants={draw(0.5)} d="M46 56 q26 -6 56 0 M46 68 q26 -6 56 0 M46 80 q20 -5 40 0" className="stroke-line" strokeWidth="2.5" />
      {/* turning page */}
      {!reduce && (
        <motion.path
          d="M115 40 q40 -12 80 0 v72 q-40 -12 -80 0 z"
          className="fill-brand-soft stroke-brand"
          strokeWidth="1.5"
          style={{ transformBox: "view-box", transformOrigin: "115px 76px" }}
          animate={{ scaleX: [1, -1, -1, 1], opacity: [0, 0.9, 0, 0] }}
          transition={{ duration: 5, times: [0, 0.35, 0.5, 1], repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
        />
      )}
      {/* pen writing */}
      <motion.path
        d="M128 64 q14 -6 28 0 t28 0"
        className="stroke-brand"
        strokeWidth="2.2"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={reduce ? undefined : { pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 4, times: [0, 0.6, 0.9, 1], repeat: Infinity }}
      />
      <motion.g
        animate={reduce ? { x: 56 } : { x: [0, 56, 56, 0] }}
        transition={{ duration: 4, times: [0, 0.6, 0.9, 1], repeat: Infinity }}
      >
        <path d="M128 64 l4 -14 l18 -26 l6 4 l-18 26 z" className="fill-panel stroke-ink/70" strokeWidth="2" />
        <path d="M146 30 l6 4" className="stroke-brand" strokeWidth="3" />
      </motion.g>
      {/* idea doodles */}
      <motion.g animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
        <motion.circle variants={draw(0.8)} cx="22" cy="24" r="10" className="stroke-brand" strokeWidth="2" />
        <motion.path variants={draw(1)} d="M18 38 h8 M19 42 h6 M22 2 v4 M6 10 l3 3 M38 10 l-3 3" className="stroke-brand" strokeWidth="2" />
      </motion.g>
      <motion.g animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}>
        <motion.path variants={draw(1.1)} d="M200 8 l-8 9 l8 9 M216 8 l8 9 l-8 9 M211 6 l-6 22" className="stroke-ink/50" strokeWidth="2" />
      </motion.g>
    </motion.svg>
  );
}

export default BlogArt;

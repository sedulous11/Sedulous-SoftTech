import { motion, useReducedMotion } from "framer-motion";

const shapes = [
  "M0 52 C 30 50, 40 40, 70 40 S 110 30, 130 24 S 170 14, 200 8",
  "M0 54 L 30 46 L 55 48 L 85 34 L 115 36 L 145 20 L 175 18 L 200 6",
  "M0 50 C 40 52, 60 30, 90 34 S 140 22, 160 18 S 185 10, 200 10",
  "M0 54 C 50 54, 70 46, 100 40 S 160 16, 200 6",
];

/* Faint rising line at the bottom of each stat card; draws in as the number counts up */
function Sparkline({ i = 0 }) {
  const reduce = useReducedMotion();
  const d = shapes[i % shapes.length];
  const id = `spark-${i}`;
  return (
    <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12b0e6" stopOpacity=".18" />
          <stop offset="1" stopColor="#12b0e6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${d} L200 60 L0 60 Z`}
        fill={`url(#${id})`}
        initial={{ opacity: reduce ? 1 : 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 1 + i * 0.15 }}
      />
      <motion.path
        d={d}
        fill="none"
        className="stroke-brand/70"
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: reduce ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export default Sparkline;

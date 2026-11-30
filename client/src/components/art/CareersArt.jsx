import { motion, useReducedMotion } from "framer-motion";
import { box } from "./draw";

const code = [
  [44, 62, 34, "stroke-brand"],
  [52, 72, 46, "stroke-white/45"],
  [52, 82, 28, "stroke-white/45"],
  [44, 92, 40, "stroke-brand"],
  [52, 102, 22, "stroke-white/45"],
];

/* "Your desk is ready": laptop typing code, steaming coffee and an empty chair */
function CareersArt({ className = "" }) {
  const reduce = useReducedMotion();
  const loop = (i) =>
    reduce
      ? { pathLength: 1 }
      : { pathLength: [0, 0, 1, 1, 0], transition: { duration: 6, times: [0, i * 0.1, i * 0.1 + 0.12, 0.9, 1], repeat: Infinity, ease: "easeOut" } };
  return (
    <div className={`relative overflow-hidden rounded-[14px] border border-white/10 bg-[#0a1424] ${className}`}>
      <svg viewBox="0 0 280 160" role="img" aria-label="Illustration: a desk with a laptop, coffee and an empty chair waiting for you" className="h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio="xMidYMid meet">
        <path d="M14 132 h252" className="stroke-white/25" strokeWidth="2" />
        {/* laptop */}
        <rect x="34" y="50" width="100" height="64" rx="6" className="fill-[#0e1a2e] stroke-brand" strokeWidth="2" />
        <path d="M22 114 h124 l-8 10 h-108 z" className="fill-[#0e1a2e] stroke-brand" strokeWidth="2" />
        {code.map(([x, y, w, c], i) => (
          <motion.path key={y} d={`M${x} ${y} h${w}`} className={c} strokeWidth="3.5" initial={{ pathLength: reduce ? 1 : 0 }} animate={loop(i)} />
        ))}
        {!reduce && (
          <motion.rect x="80" y="98" width="2.5" height="9" className="fill-brand" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
        )}
        {/* coffee */}
        <path d="M156 106 h24 v14 a8 8 0 0 1 -8 8 h-8 a8 8 0 0 1 -8 -8 z" className="fill-[#0e1a2e] stroke-white/70" strokeWidth="2" />
        <path d="M180 110 a5 5 0 0 1 0 10" className="stroke-white/70" strokeWidth="2" />
        {[162, 172].map((x, i) => (
          <motion.path
            key={x}
            d={`M${x} 98 c-4 -6 4 -10 0 -16`}
            className="stroke-white/50"
            strokeWidth="2"
            animate={reduce ? undefined : { y: [2, -6], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
          />
        ))}
        {/* empty chair, gently swivelling */}
        <motion.g style={box} animate={reduce ? undefined : { scaleX: [1, 0.55, 1] }} transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}>
          <path d="M212 96 v-34 a7 7 0 0 1 7 -7 h18 a7 7 0 0 1 7 7 v34" className="fill-brand/10 stroke-brand" strokeWidth="2" />
          <path d="M204 98 h48" className="stroke-brand" strokeWidth="3" />
          <path d="M228 98 v18 M212 130 l16 -14 l16 14" className="stroke-brand" strokeWidth="2" />
        </motion.g>
        <motion.g animate={reduce ? undefined : { y: [0, -4, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
          <rect x="226" y="16" width="44" height="24" rx="12" className="fill-brand" />
          <path d="M238 40 l-4 7 l10 -7" className="fill-brand" />
          <text x="248" y="32.5" textAnchor="middle" className="fill-white font-sans text-[12.5px] font-bold" stroke="none">
            You?
          </text>
        </motion.g>
      </svg>
    </div>
  );
}

export default CareersArt;

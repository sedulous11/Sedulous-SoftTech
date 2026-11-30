import { motion, useReducedMotion } from "framer-motion";

/*
  Line art for the "Security & quality" section: a shield with a padlock that a
  scan line sweeps over, an orbit with small check / server / monitoring badges,
  and data packets travelling round the orbit. Draws on scroll, then idles gently.
*/
const draw = (delay = 0) => ({
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { pathLength: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2, delay } } },
});
const pop = (delay = 0) => ({
  hidden: { scale: 0, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { delay, type: "spring", stiffness: 260, damping: 18 } },
});

const SHIELD = "M180 52 L236 72 V122 C236 162 212 188 180 204 C148 188 124 162 124 122 V72 Z";
const ORBIT = "M70 128 a110 110 0 1 0 220 0 a110 110 0 1 0 -220 0";
const box = { transformBox: "fill-box", transformOrigin: "center" };

const badges = [
  { x: 70, y: 128, d: "M-7 0 l5 5 l9 -10", delay: 1.2, label: "check" },
  { x: 264, y: 58, d: "M-9 -9 h18 v7 h-18 z M-9 2 h18 v7 h-18 z M-5 -5.5 h.1 M-5 5.5 h.1", delay: 1.4, label: "server" },
  { x: 270, y: 196, d: "M-11 0 h5 l3 -7 l4 14 l3 -7 h7", delay: 1.6, label: "monitor" },
];

function SecurityArt({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 360 256"
      role="img"
      aria-label="Illustration: a shield with a padlock, surrounded by quality and monitoring checks"
      className={`h-auto w-full max-w-[380px] overflow-visible ${className}`}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <clipPath id="sec-shield-clip">
          <path d={SHIELD} />
        </clipPath>
      </defs>

      {/* orbit rings */}
      <path d={ORBIT} className="stroke-line" strokeDasharray="2 7" />
      <circle cx="180" cy="128" r="80" className="stroke-line" />

      {/* data packets travelling round the orbit */}
      {!reduce &&
        [0, 3.5].map((b) => (
          <circle key={b} r="4" className="fill-brand">
            <animateMotion dur="7s" begin={`${b}s`} repeatCount="indefinite" path={ORBIT} />
          </circle>
        ))}

      {/* pulse ring from the shield */}
      {!reduce && (
        <motion.circle
          cx="180"
          cy="128"
          r="70"
          className="stroke-brand"
          strokeWidth="1.5"
          style={box}
          animate={{ scale: [0.85, 1.25], opacity: [0.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut", delay: 1.5 }}
        />
      )}

      {/* shield */}
      <motion.g animate={reduce ? undefined : { y: [0, -5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
        <motion.path variants={draw(0)} d={SHIELD} className="fill-panel stroke-brand" strokeWidth="2.4" />
        <motion.path variants={draw(0.3)} d="M180 66 L224 82 V122 C224 154 205 175 180 189" className="stroke-brand/35" strokeWidth="1.5" />

        {/* padlock */}
        <motion.path variants={draw(0.6)} d="M166 118 v-10 a14 14 0 0 1 28 0 v10" className="stroke-brand" strokeWidth="2.6" />
        <motion.rect variants={draw(0.7)} x="156" y="117" width="48" height="38" rx="8" className="fill-brand-soft stroke-brand" strokeWidth="2.4" />
        <motion.path variants={draw(1)} d="M180 131 v9" className="stroke-brand" strokeWidth="3" />
        <motion.circle variants={pop(1)} cx="180" cy="130" r="4.5" className="fill-brand" />

        {/* scan line sweeping inside the shield */}
        {!reduce && (
          <g clipPath="url(#sec-shield-clip)">
            <motion.g animate={{ y: [0, 150, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}>
              <rect x="120" y="44" width="120" height="14" className="fill-brand/10" />
              <path d="M120 58 h120" className="stroke-brand/70" strokeWidth="1.5" />
            </motion.g>
          </g>
        )}
      </motion.g>

      {/* badges on the orbit */}
      {badges.map(({ x, y, d, delay, label }, i) => (
        <motion.g key={label} variants={pop(delay)} style={box}>
          <g transform={`translate(${x} ${y})`}>
            <motion.g animate={reduce ? undefined : { y: [0, i % 2 ? 4 : -4, 0] }} transition={{ duration: 3.4 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}>
              <circle r="21" className="fill-panel stroke-brand" strokeWidth="2" />
              <path d={d} className="stroke-brand" strokeWidth="2.2" />
            </motion.g>
          </g>
        </motion.g>
      ))}

      {/* sparkles */}
      {[
        [40, 40, 0],
        [326, 128, 1],
        [120, 236, 2],
      ].map(([x, y, dl]) => (
        <motion.path
          key={`${x}-${y}`}
          d={`M${x} ${y - 6} v12 M${x - 6} ${y} h12`}
          className="stroke-brand"
          strokeWidth="2"
          style={box}
          animate={reduce ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.8, 1.15, 0.8] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: dl }}
        />
      ))}
    </motion.svg>
  );
}

export default SecurityArt;

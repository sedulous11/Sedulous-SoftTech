import { motion, useReducedMotion } from "framer-motion";

/*
  Line art for the FAQ section: a question bubble, a flowing dashed thread and an
  answer bubble with "typing" dots, plus a small envelope for the email line.
  Lines draw themselves when scrolled into view, then idle gently.
*/
const draw = (delay = 0) => ({
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { pathLength: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2, delay } } },
});

function FaqArt({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 360 250"
      role="img"
      aria-label="Illustration: a question bubble connected to an answer bubble"
      className={`h-auto w-full max-w-[380px] overflow-visible ${className}`}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* soft background rings */}
      <circle cx="190" cy="125" r="110" className="stroke-line" strokeDasharray="2 7" />
      <circle cx="190" cy="125" r="76" className="stroke-line" />

      {/* question bubble */}
      <motion.g animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        <motion.path
          variants={draw(0)}
          d="M40 30 h118 a16 16 0 0 1 16 16 v44 a16 16 0 0 1 -16 16 h-74 l-22 18 v-18 h-22 a16 16 0 0 1 -16 -16 v-44 a16 16 0 0 1 16 -16 z"
          className="fill-panel stroke-brand"
          strokeWidth="2.2"
        />
        <motion.path variants={draw(0.5)} d="M88 56 a11 11 0 1 1 15 10 c-4 2 -5 4 -5 8" className="stroke-brand" strokeWidth="3" />
        <motion.circle variants={draw(0.8)} cx="98" cy="84" r="1.6" className="fill-brand stroke-brand" strokeWidth="2" />
        <motion.path variants={draw(0.7)} d="M122 60 h34 M122 72 h24" className="stroke-line" strokeWidth="3" />
      </motion.g>

      {/* flowing thread between the bubbles */}
      <motion.path
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6, delay: 0.6 } } }}
        d="M150 124 C 190 128, 196 150, 214 160"
        className="stroke-brand"
        strokeWidth="2"
        strokeDasharray="5 7"
        animate={reduce ? undefined : { strokeDashoffset: [0, -24] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
      />

      {/* answer bubble with typing dots */}
      <motion.g animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}>
        <motion.path
          variants={draw(0.9)}
          d="M206 140 h118 a16 16 0 0 1 16 16 v40 a16 16 0 0 1 -16 16 h-22 v18 l-22 -18 h-74 a16 16 0 0 1 -16 -16 v-40 a16 16 0 0 1 16 -16 z"
          className="fill-brand-soft stroke-brand"
          strokeWidth="2.2"
        />
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={240 + i * 18}
            cy="176"
            r="5"
            className="fill-brand"
            initial={{ opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: [0.25, 1, 0.25], y: [0, -4, 0] }}
            transition={{ duration: 1.2, repeat: reduce ? 0 : Infinity, delay: 1.4 + i * 0.18 }}
          />
        ))}
        <motion.path variants={draw(1.2)} d="M296 168 h26 M296 182 h18" className="stroke-brand/40" strokeWidth="3" />
      </motion.g>

      {/* envelope (email) */}
      <motion.g animate={reduce ? undefined : { rotate: [-4, 4, -4] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <motion.rect variants={draw(1.1)} x="276" y="46" width="50" height="34" rx="6" className="fill-panel stroke-ink/40" strokeWidth="2" />
        <motion.path variants={draw(1.3)} d="M278 50 l23 18 l23 -18" className="stroke-ink/40" strokeWidth="2" />
      </motion.g>

      {/* sparkles */}
      {[
        [30, 170, 0],
        [176, 22, 0.8],
        [342, 118, 1.6],
      ].map(([x, y, d]) => (
        <motion.path
          key={`${x}-${y}`}
          d={`M${x} ${y - 7} v14 M${x - 7} ${y} h14`}
          className="stroke-brand"
          strokeWidth="2"
          animate={reduce ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.8, 1.15, 0.8] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: d }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      ))}
    </motion.svg>
  );
}

export default FaqArt;

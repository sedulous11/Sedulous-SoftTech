import { motion, useReducedMotion } from "framer-motion";
import { box, draw, fade, viewProps } from "./draw";

const TRAIL = "M8 134 C 40 130, 60 110, 80 96 S 116 64, 132 52";

/* Paper rocket lifting off along a dotted trail, for the consultation banner */
function RocketArt({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg viewBox="0 0 180 140" aria-hidden="true" className={`overflow-visible ${className}`} {...viewProps(reduce)}>
      <motion.path
        variants={fade(0.2)}
        d={TRAIL}
        className="stroke-white/60"
        strokeWidth="2.2"
        strokeDasharray="3 7"
        animate={reduce ? undefined : { strokeDashoffset: [0, -20] }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      {[
        [20, 30],
        [160, 112],
        [96, 18],
      ].map(([x, y], i) => (
        <motion.path
          key={x}
          d={`M${x} ${y - 5} v10 M${x - 5} ${y} h10`}
          className="stroke-white/60"
          strokeWidth="1.8"
          style={box}
          animate={reduce ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.8, 1.1, 0.8] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.7 }}
        />
      ))}
      <g transform="translate(140 44) rotate(42)">
        <motion.g animate={reduce ? undefined : { y: [0, -5, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
          {!reduce && (
            <motion.path
              d="M-5 16 q5 16 10 0"
              className="fill-brand/60 stroke-brand"
              strokeWidth="1.5"
              style={{ transformBox: "fill-box", transformOrigin: "top" }}
              animate={{ scaleY: [0.6, 1.3, 0.6] }}
              transition={{ duration: 0.4, repeat: Infinity }}
            />
          )}
          <motion.path variants={draw(1)} d="M0 -26 c11 9 13 27 7 40 h-14 c-6 -13 -4 -31 7 -40 z" className="fill-white stroke-white" strokeWidth="2" />
          <motion.circle variants={draw(1.3)} cx="0" cy="-6" r="4.5" className="fill-brand stroke-[#08304a]" strokeWidth="2" />
          <motion.path variants={draw(1.4)} d="M-7 6 l-8 10 v-12 M7 6 l8 10 v-12" className="stroke-white" strokeWidth="2" />
        </motion.g>
      </g>
    </motion.svg>
  );
}

export default RocketArt;

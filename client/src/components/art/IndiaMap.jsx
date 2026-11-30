import { motion, useReducedMotion } from "framer-motion";
import { draw, fade, pop, box, viewProps } from "./draw";

const INDIA =
  "M70 10 L103 25 L120 55 L113 70 L135 80 L165 95 L205 101 L213 107 L223 112 L245 105 L270 87 L290 90 L298 100 L278 114 L271 130 L258 140 L251 160 L244 144 L237 143 L241 130 L223 127 L215 120 L206 135 L212 150 L215 163 L195 166 L193 175 L175 187 L148 210 L128 222 L126 245 L124 277 L108 291 L100 299 L90 285 L79 258 L71 235 L59 215 L53 190 L54 172 L51 165 L30 172 L15 157 L28 151 L7 144 L26 137 L35 136 L29 123 L21 110 L44 101 L59 81 L70 71 L71 60 L64 46 L68 33 L62 24 Z";

const HQ = [99, 94];
const cities = [
  [54, 189],
  [101, 250],
  [205, 152],
  [134, 112],
  [110, 206],
  [155, 127],
  [83, 111],
];

/* Line map of India: Noida pulses and dotted arcs reach out across the country */
function IndiaMap({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 310 310"
      role="img"
      aria-label="Illustration: a map of India with routes from our Noida office"
      className={`h-auto w-full overflow-visible ${className}`}
      {...viewProps(reduce)}
    >
      <motion.path variants={draw(0, 2)} d={INDIA} className="fill-brand-soft/40 stroke-brand/70" strokeWidth="1.6" />

      {cities.map(([x, y], i) => {
        // bend each arc sideways, perpendicular to the straight line
        const dx = x - HQ[0], dy = y - HQ[1];
        const side = x >= HQ[0] ? 1 : -1;
        const mx = (HQ[0] + x) / 2 - dy * 0.28 * side;
        const my = (HQ[1] + y) / 2 + dx * 0.28 * side;
        return (
          <g key={`${x}-${y}`}>
            <motion.path
              variants={fade(0.8 + i * 0.12)}
              d={`M${HQ[0]} ${HQ[1]} Q ${mx} ${my} ${x} ${y}`}
              className="stroke-brand"
              strokeWidth="1.5"
              strokeDasharray="3 5"
              animate={reduce ? undefined : { strokeDashoffset: [0, -16] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle variants={pop(1.4 + i * 0.12)} cx={x} cy={y} r="4" className="fill-panel stroke-brand" strokeWidth="2" style={box} />
          </g>
        );
      })}

      {/* Noida HQ */}
      {!reduce && (
        <motion.circle
          cx={HQ[0]}
          cy={HQ[1]}
          r="9"
          className="stroke-brand"
          strokeWidth="2"
          style={box}
          animate={{ scale: [1, 2.6], opacity: [0.7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <motion.circle variants={pop(0.6)} cx={HQ[0]} cy={HQ[1]} r="7" className="fill-brand" style={box} />
      <motion.g variants={pop(1)} style={box}>
        <rect x={HQ[0] - 96} y={HQ[1] - 40} width="76" height="26" rx="13" className="fill-ink" />
        <text x={HQ[0] - 58} y={HQ[1] - 22.5} textAnchor="middle" className="fill-night font-sans text-[12px] font-bold" stroke="none">
          Noida HQ
        </text>
        <path d={`M${HQ[0] - 24} ${HQ[1] - 18} L${HQ[0] - 6} ${HQ[1] - 6}`} className="stroke-ink" strokeWidth="1.5" />
      </motion.g>
    </motion.svg>
  );
}

export default IndiaMap;

import { motion, useReducedMotion } from "framer-motion";
import { draw, fade, pop, box, viewProps } from "./draw";

/*
  Thin cyan line drawings that trace themselves in when they scroll into view,
  then keep a small idle motion going (the CupidCoder line-art idea).
*/

const ROUTE = "M44 70 C 90 18, 130 18, 168 62 S 250 108, 300 60";

/* Contact: phone → mail → chat, with a paper plane flying the dotted route */
export function ContactRoute({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg viewBox="0 0 360 120" aria-hidden="true" className={`h-auto w-full overflow-visible ${className}`} {...viewProps(reduce)}>
      {/* route */}
      <motion.path variants={fade(0.3)} d={ROUTE} className="stroke-brand/45" strokeWidth="1.6" strokeDasharray="3 6" />
      {/* phone */}
      <motion.rect variants={draw(0)} x="22" y="50" width="26" height="44" rx="5" className="stroke-brand" strokeWidth="1.8" />
      <motion.path variants={draw(0.3)} d="M31 86 h8" className="stroke-brand" strokeWidth="1.8" />
      {[0, 1].map((i) => (
        <motion.path
          key={i}
          d={`M${54 + i * 6} ${62 - i * 4} a${8 + i * 6} ${8 + i * 6} 0 0 1 0 ${16 + i * 8}`}
          className="stroke-brand"
          strokeWidth="1.6"
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={reduce ? undefined : { opacity: [0.15, 1, 0.15] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
      {/* envelope */}
      <motion.rect variants={draw(0.5)} x="146" y="48" width="44" height="30" rx="4" className="stroke-brand" strokeWidth="1.8" />
      <motion.path variants={draw(0.8)} d="M147 50 l21 16 l21 -16" className="stroke-brand" strokeWidth="1.8" />
      {/* chat bubble */}
      <motion.path variants={draw(1)} d="M292 40 h40 a6 6 0 0 1 6 6 v22 a6 6 0 0 1 -6 6 h-26 l-10 9 v-9 h-4 a6 6 0 0 1 -6 -6 v-22 a6 6 0 0 1 6 -6 z" className="stroke-brand" strokeWidth="1.8" />
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} variants={pop(1.4 + i * 0.1)} cx={303 + i * 9} cy="57" r="2.2" className="fill-brand" style={box} />
      ))}
      {/* nodes on the route */}
      {[
        [44, 70],
        [168, 62],
        [300, 60],
      ].map(([x, y], i) => (
        <motion.circle key={i} variants={pop(0.6 + i * 0.2)} cx={x} cy={y} r="3" className="fill-brand" style={box} />
      ))}
      {/* paper plane following the route */}
      {!reduce && (
        <g>
          <path d="M-9 -6 L10 0 L-9 6 L-5 0 Z" className="fill-brand/25 stroke-brand" strokeWidth="1.4" />
          <animateMotion dur="5s" begin="1.6s" repeatCount="indefinite" rotate="auto" path={ROUTE} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />
        </g>
      )}
    </motion.svg>
  );
}

const TRACES = [
  "M120 66 H86 V30 H40",
  "M120 94 H70 V130 H34",
  "M200 66 H236 V28 H284",
  "M200 94 H244 V132 H290",
  "M146 50 V20",
  "M174 110 V142",
];

/* Services: a chip with circuit traces; small pulses run out along them */
export function CircuitArt({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg viewBox="0 0 320 160" aria-hidden="true" className={`h-auto w-full overflow-visible ${className}`} {...viewProps(reduce)}>
      {TRACES.map((d, i) => (
        <motion.path key={d} variants={draw(0.4 + i * 0.12, 1)} d={d} className="stroke-brand/60" strokeWidth="1.6" />
      ))}
      {/* chip */}
      <motion.rect variants={draw(0)} x="120" y="44" width="80" height="72" rx="10" className="stroke-brand" strokeWidth="2" />
      <motion.rect variants={draw(0.3)} x="138" y="62" width="44" height="36" rx="5" className="stroke-brand/70" strokeWidth="1.6" />
      {[0, 1, 2, 3].map((i) => (
        <motion.path key={`p${i}`} variants={draw(0.2 + i * 0.05, 0.4)} d={`M${132 + i * 19} 44 v-8 M${132 + i * 19} 116 v8`} className="stroke-brand/70" strokeWidth="1.6" />
      ))}
      <motion.text variants={fade(0.9)} x="160" y="85" textAnchor="middle" className="fill-brand font-display text-[11px] font-semibold" stroke="none">
        S/T
      </motion.text>
      {/* end nodes */}
      {[[40, 30], [34, 130], [284, 28], [290, 132], [146, 20], [174, 142]].map(([x, y], i) => (
        <motion.circle key={i} variants={pop(1.1 + i * 0.08)} cx={x} cy={y} r="3.4" className="fill-panel stroke-brand" strokeWidth="1.6" style={box} />
      ))}
      {/* pulses */}
      {!reduce &&
        TRACES.map((d, i) => (
          <circle key={`m${i}`} r="2.4" className="fill-brand">
            <animateMotion dur={`${2.2 + (i % 3) * 0.5}s`} begin={`${1.6 + i * 0.35}s`} repeatCount="indefinite" path={d} />
          </circle>
        ))}
    </motion.svg>
  );
}

/* Work: a browser window and a phone sketch, with code lines writing themselves */
export function ScreensArt({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg viewBox="0 0 300 170" aria-hidden="true" className={`h-auto w-full overflow-visible ${className}`} {...viewProps(reduce)}>
      <motion.rect variants={draw(0)} x="20" y="20" width="200" height="130" rx="10" className="stroke-brand" strokeWidth="1.8" />
      <motion.path variants={draw(0.3)} d="M20 42 H220" className="stroke-brand/70" strokeWidth="1.6" />
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} variants={pop(0.5 + i * 0.08)} cx={34 + i * 10} cy="31" r="2.6" className="fill-brand/70" style={box} />
      ))}
      {[
        [40, 62, 70],
        [52, 76, 96],
        [52, 90, 62],
        [40, 104, 84],
        [52, 118, 110],
      ].map(([x, y, w], i) => (
        <motion.path
          key={y}
          d={`M${x} ${y} h${w}`}
          className={i % 2 ? "stroke-brand" : "stroke-brand/50"}
          strokeWidth="3"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={reduce ? undefined : { pathLength: [0, 0, 1, 1, 0] }}
          transition={{ duration: 6, times: [0, i * 0.08, i * 0.08 + 0.15, 0.88, 1], repeat: Infinity, ease: "easeOut" }}
        />
      ))}
      {/* phone */}
      <motion.rect variants={draw(0.6)} x="218" y="56" width="62" height="104" rx="12" className="fill-panel stroke-brand" strokeWidth="1.8" />
      <motion.path variants={draw(0.9)} d="M240 66 h18" className="stroke-brand/70" strokeWidth="1.6" />
      <motion.rect variants={draw(1)} x="228" y="80" width="42" height="26" rx="5" className="stroke-brand/70" strokeWidth="1.6" />
      <motion.path variants={draw(1.1)} d="M228 116 h42 M228 126 h30 M228 136 h36" className="stroke-brand/50" strokeWidth="1.6" />
      {!reduce && (
        <motion.circle cx="249" cy="93" r="5" className="fill-brand/30" animate={{ scale: [1, 1.6, 1], opacity: [0.8, 0, 0.8] }} transition={{ duration: 2.2, repeat: Infinity }} style={box} />
      )}
    </motion.svg>
  );
}

/* Contact "what happens next": a looping thread joins the three steps and a pulse travels along it */
const THREAD = "M140 40 C 230 0, 330 80, 420 40 S 610 0, 700 40";
export function StepsThread({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg viewBox="0 0 840 80" preserveAspectRatio="none" aria-hidden="true" className={`h-auto w-full overflow-visible ${className}`} {...viewProps(reduce)}>
      <motion.path variants={draw(0, 1.8)} d={THREAD} className="stroke-brand/40" strokeWidth="1.6" />
      {[140, 420, 700].map((x, i) => (
        <motion.circle key={x} variants={pop(0.4 + i * 0.5)} cx={x} cy="40" r="5" className="fill-brand" style={box} />
      ))}
      {!reduce && (
        <circle r="4" className="fill-brand">
          <animateMotion dur="4.5s" begin="1.8s" repeatCount="indefinite" path={THREAD} calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.45 0 0.55 1" />
        </circle>
      )}
    </motion.svg>
  );
}

/* Contact location: a pin over a little street grid, with ripples where the office is */
export function OfficePinArt({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg viewBox="0 0 160 110" aria-hidden="true" className={`h-auto w-full ${className}`} {...viewProps(reduce)}>
      <motion.path variants={draw(0, 1.4)} d="M8 82 H152 M8 58 L152 96 M44 14 V104 M116 10 L100 106" className="stroke-current opacity-30" strokeWidth="1.4" />
      <motion.path variants={draw(0.3)} d="M120 24 h22 v22 h-22z M18 20 h16 v14 h-16z M128 70 h18 v14 h-18z" className="stroke-current opacity-45" strokeWidth="1.4" />
      {[0, 1, 2].map((i) => (
        <motion.ellipse
          key={i}
          cx="80"
          cy="80"
          rx="10"
          ry="4"
          className="stroke-brand"
          strokeWidth="1.4"
          style={box}
          initial={{ opacity: 0, scale: 1 }}
          animate={reduce ? { opacity: 0.4 } : { opacity: [0.7, 0], scale: [1, 3.2] }}
          transition={{ duration: 2.4, delay: i * 0.8, repeat: Infinity, ease: "easeOut" }}
        />
      ))}
      <motion.g variants={pop(0.8)} style={box}>
        <motion.path
          d="M80 80 C 66 62, 62 54, 62 46 a18 18 0 0 1 36 0 c0 8 -4 16 -18 34 z"
          className="fill-brand stroke-brand"
          strokeWidth="1.6"
          animate={reduce ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.g>
      <motion.circle variants={pop(1)} cx="80" cy="46" r="6" className="fill-white" style={box} />
    </motion.svg>
  );
}

/* Footer call to action: an idea (light bulb) travels along a dashed line into a conversation */
export function TalkArt({ className = "" }) {
  const reduce = useReducedMotion();
  const trail = "M52 86 C 80 118, 112 40, 146 66";
  return (
    <motion.svg viewBox="0 0 230 130" fill="none" aria-hidden="true" className={className} {...viewProps(reduce)}>
      {/* light bulb */}
      <motion.path variants={draw(0)} d="M36 74c-9-6-14-15-14-25a24 24 0 0 1 48 0c0 10-5 19-14 25v8H36z" stroke="#fff" strokeOpacity=".85" strokeWidth="1.8" strokeLinejoin="round" />
      <motion.path variants={draw(0.3)} d="M37 90h18M39 97h14M40 60l6 8 6-8" stroke="#fff" strokeOpacity=".85" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path variants={draw(0.2)} d="M46 13v-7M70 22l5-5M22 22l-5-5M80 46h7M12 46h-7" stroke="#8db0f4" strokeWidth="1.8" strokeLinecap="round" />
      {/* the idea's path into the chat */}
      <motion.path variants={draw(0.6, 1.4)} d={trail} stroke="#8db0f4" strokeWidth="1.6" strokeDasharray="4 6" />
      {!reduce && (
        <circle r="3.2" fill="#8db0f4">
          <animateMotion dur="3.2s" begin="1.8s" repeatCount="indefinite" path={trail} />
        </circle>
      )}
      {/* two speech bubbles, the second one typing */}
      <motion.path variants={draw(1)} d="M150 22h56a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10h-34l-12 11v-11h-10a10 10 0 0 1-10-10V32a10 10 0 0 1 10-10z" stroke="#fff" strokeOpacity=".85" strokeWidth="1.8" strokeLinejoin="round" />
      <motion.path variants={draw(1.3)} d="M156 38h44M156 49h30" stroke="#fff" strokeOpacity=".55" strokeWidth="1.8" strokeLinecap="round" />
      <motion.path variants={draw(1.5)} d="M128 84h44a9 9 0 0 1 9 9v12a9 9 0 0 1-9 9h-30l-10 9v-9h-4a9 9 0 0 1-9-9V93a9 9 0 0 1 9-9z" stroke="#8db0f4" strokeWidth="1.8" strokeLinejoin="round" />
      {[141, 151, 161].map((cx, i) => (
        <motion.circle
          key={cx}
          variants={pop(1.8 + i * 0.1)}
          cx={cx}
          cy="99"
          r="2.6"
          fill="#8db0f4"
          style={box}
          animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
        />
      ))}
    </motion.svg>
  );
}

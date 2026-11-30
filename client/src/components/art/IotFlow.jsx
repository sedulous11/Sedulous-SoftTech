import { motion, useReducedMotion } from "framer-motion";
import { draw, fade, pop, viewProps } from "./draw";

const TO_CLOUD = "M96 62 C 126 62, 140 52, 166 52";
const TO_DASH = "M240 56 C 262 56, 270 58, 290 58";

/* Device → cloud → dashboard: what Sedulous builds end to end */
function IotFlow({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <div className={`rounded-[14px] border border-white/15 bg-[#06101e]/80 px-3 pb-1 pt-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,.7)] backdrop-blur-md ${className}`}>
      <motion.svg viewBox="0 0 400 124" role="img" aria-label="Illustration: a device sends data to the cloud and on to a live dashboard" className="h-auto w-full" {...viewProps(reduce)}>
        {/* device */}
        <motion.rect variants={draw(0)} x="34" y="34" width="38" height="56" rx="8" className="fill-[#0b1424] stroke-white/80" strokeWidth="2" />
        <motion.rect variants={draw(0.2)} x="41" y="42" width="24" height="16" rx="3" className="stroke-brand" strokeWidth="2" />
        <motion.circle variants={pop(0.5)} cx="53" cy="74" r="5" className="fill-brand" />
        {/* signal waves */}
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M${78 + i * 7} ${50 - i * 4} a${10 + i * 7} ${10 + i * 7} 0 0 1 0 ${24 + i * 8}`}
            className="stroke-brand"
            strokeWidth="2"
            initial={{ opacity: reduce ? 1 : 0 }}
            animate={reduce ? undefined : { opacity: [0.15, 1, 0.15] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.25 }}
          />
        ))}
        {/* routes */}
        <motion.path variants={fade(0.4)} d={TO_CLOUD} className="stroke-white/40" strokeWidth="1.8" strokeDasharray="4 6" />
        <motion.path variants={fade(0.9)} d={TO_DASH} className="stroke-white/40" strokeWidth="1.8" strokeDasharray="4 6" />
        {/* cloud */}
        <motion.path
          variants={draw(0.6)}
          d="M176 74 h56 a16 16 0 0 0 2 -32 a24 24 0 0 0 -45 -6 a17 17 0 0 0 -13 38 z"
          className="fill-[#0b1424] stroke-white/80"
          strokeWidth="2"
        />
        <motion.path variants={draw(1)} d="M196 60 l8 -8 l8 8 M204 52 v16" className="stroke-brand" strokeWidth="2" />
        {/* dashboard */}
        <motion.rect variants={draw(1.1)} x="292" y="28" width="86" height="58" rx="7" className="fill-[#0b1424] stroke-white/80" strokeWidth="2" />
        <motion.path variants={draw(1.3)} d="M323 86 v10 M311 98 h24" className="stroke-white/80" strokeWidth="2" />
        {[0, 1, 2].map((i) => (
          <motion.rect key={i} variants={pop(1.4 + i * 0.1)} x={302 + i * 11} y={66 - i * 7} width="7" height={12 + i * 7} rx="1.5" className="fill-brand/50" />
        ))}
        <motion.path variants={draw(1.6)} d="M338 74 l8 -8 l8 4 l14 -16" className="stroke-brand" strokeWidth="2.2" />
        {/* labels */}
        {[
          ["Device", 53],
          ["Cloud", 205],
          ["Dashboard", 335],
        ].map(([t, x]) => (
          <text key={t} x={x} y="118" textAnchor="middle" className="fill-white/70 font-sans text-[12px] font-semibold" stroke="none">
            {t}
          </text>
        ))}
        {/* data packets */}
        {!reduce &&
          [TO_CLOUD, TO_DASH].map((p, i) => (
            <circle key={p} r="3.5" className="fill-brand">
              <animateMotion dur="1.8s" begin={`${i * 0.9}s`} repeatCount="indefinite" path={p} />
            </circle>
          ))}
      </motion.svg>
    </div>
  );
}

export default IotFlow;

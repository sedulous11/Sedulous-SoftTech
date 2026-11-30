import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LuFingerprint, LuWind, LuTrainFront, LuCloud } from "react-icons/lu";

/*
  Illustration of what Sedulous builds end to end: field devices -> cloud -> dashboard.
  Readings drift slightly every couple of seconds to feel "live".
*/

const devices = [
  { y: 64, label: "Biometric gate", icon: LuFingerprint, key: "people", unit: " checked in" },
  { y: 184, label: "Gas sensor, bay 4", icon: LuWind, key: "gas", unit: " ppm" },
  { y: 304, label: "Coach counter", icon: LuTrainFront, key: "coach", unit: "% occupied" },
];

const HUB = { x: 292, y: 226 };
const DASH = { x: 372, y: 112, w: 168, h: 228 };

const wire = (y) => `M196 ${y + 42} C 240 ${y + 42}, 236 ${HUB.y}, ${HUB.x - 34} ${HUB.y}`;
const hubToDash = `M${HUB.x + 34} ${HUB.y} L ${DASH.x} ${HUB.y}`;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function useLiveReadings(active) {
  const [r, setR] = useState({
    people: 418,
    gas: 12,
    coach: 76,
    history: [40, 46, 44, 52, 58, 55, 63, 61, 68, 72, 70, 76],
  });

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setR((p) => {
        const coach = clamp(p.coach + Math.round(Math.random() * 6 - 3), 58, 94);
        return {
          people: p.people + (Math.random() > 0.35 ? Math.ceil(Math.random() * 3) : 0),
          gas: clamp(p.gas + Math.round(Math.random() * 4 - 2), 8, 19),
          coach,
          history: [...p.history.slice(1), coach],
        };
      });
    }, 1800);
    return () => clearInterval(id);
  }, [active]);

  return r;
}

function SignalConsole() {
  const reduce = useReducedMotion();
  const r = useLiveReadings(!reduce);

  const spark = r.history
    .map((v, i) => `${DASH.x + 16 + i * 12.4},${DASH.y + 196 - (v - 30) * 1.15}`)
    .join(" ");

  const draw = (delay) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
        };
  const appear = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay },
        };

  return (
    <figure className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-ink-2 to-ink p-3 shadow-[0_40px_80px_-30px_rgba(10,37,64,.7)] ring-1 ring-white/10 sm:p-4">
      <figcaption className="flex items-center justify-between px-3 pb-1 pt-2 text-[13px] text-white/60">
        <span>From sensor to screen</span>
        <span className="flex items-center gap-2 text-white/80">
          <span className="live-dot size-2 rounded-full bg-signal" aria-hidden="true" />
          Live
        </span>
      </figcaption>

      <svg
        viewBox="0 0 560 420"
        className="h-auto w-full"
        role="img"
        aria-label="Illustration: a biometric gate, a gas sensor and a coach counter send live readings to the cloud, which feeds a dashboard."
      >
        {/* wires */}
        {devices.map((d, i) => (
          <g key={d.key}>
            <motion.path d={wire(d.y)} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="2" {...draw(0.25 + i * 0.12)} />
            <path
              d={wire(d.y)}
              fill="none"
              stroke="#22c7f5"
              strokeWidth="2.5"
              strokeLinecap="round"
              className={reduce ? "" : "signal-path"}
              style={{ animationDelay: `${i * 0.4}s`, opacity: reduce ? 0 : 1 }}
            />
          </g>
        ))}
        <motion.path d={hubToDash} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="2" {...draw(0.7)} />
        <path
          d={hubToDash}
          fill="none"
          stroke="#ffb547"
          strokeWidth="2.5"
          strokeLinecap="round"
          className={reduce ? "" : "signal-path"}
          style={{ opacity: reduce ? 0 : 1 }}
        />

        {/* devices */}
        {devices.map((d, i) => {
          const Icon = d.icon;
          return (
            <motion.g key={d.key} {...appear(0.1 + i * 0.1)}>
              <rect x="20" y={d.y} width="176" height="84" rx="16" fill="#163d66" stroke="rgba(255,255,255,.1)" />
              <rect x="34" y={d.y + 16} width="36" height="36" rx="10" fill="rgba(18,165,214,.16)" />
              <Icon x="42" y={d.y + 24} size={20} color="#22c7f5" />
              <text x="82" y={d.y + 31} fill="rgba(255,255,255,.62)" fontSize="12.5" fontFamily="Hanken Grotesk, sans-serif">
                {d.label}
              </text>
              <text x="82" y={d.y + 57} fill="#fff" fontSize="20" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">
                <tspan fill="#ffb547">{r[d.key]}</tspan>
                <tspan fontSize="12.5" fontWeight="500" fill="rgba(255,255,255,.6)" fontFamily="Hanken Grotesk, sans-serif">
                  {d.unit}
                </tspan>
              </text>
            </motion.g>
          );
        })}

        {/* hub */}
        <motion.g {...appear(0.55)}>
          <circle cx={HUB.x} cy={HUB.y} r="44" fill="rgba(18,165,214,.08)" />
          <circle cx={HUB.x} cy={HUB.y} r="34" fill="#0a2540" stroke="#22c7f5" strokeWidth="2" />
          <LuCloud x={HUB.x - 12} y={HUB.y - 18} size={24} color="#22c7f5" />
          <text x={HUB.x} y={HUB.y + 20} textAnchor="middle" fill="rgba(255,255,255,.75)" fontSize="10.5" fontFamily="Hanken Grotesk, sans-serif">
            Cloud
          </text>
        </motion.g>

        {/* dashboard */}
        <motion.g {...appear(0.85)}>
          <rect x={DASH.x} y={DASH.y} width={DASH.w} height={DASH.h} rx="18" fill="#fff" />
          <text x={DASH.x + 16} y={DASH.y + 30} fill="#52667a" fontSize="12" fontFamily="Hanken Grotesk, sans-serif">
            Today's dashboard
          </text>
          <text x={DASH.x + 16} y={DASH.y + 70} fill="#0a2540" fontSize="34" fontWeight="800" fontFamily="Bricolage Grotesque, sans-serif">
            {r.people}
          </text>
          <text x={DASH.x + 16} y={DASH.y + 90} fill="#52667a" fontSize="11.5" fontFamily="Hanken Grotesk, sans-serif">
            staff on site
          </text>
          <line x1={DASH.x + 16} x2={DASH.x + DASH.w - 16} y1={DASH.y + 110} y2={DASH.y + 110} stroke="#d6e0e8" />
          <text x={DASH.x + 16} y={DASH.y + 130} fill="#52667a" fontSize="11.5" fontFamily="Hanken Grotesk, sans-serif">
            Coach occupancy
          </text>
          <polyline points={spark} fill="none" stroke="#22c7f5" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          <circle
            cx={DASH.x + 16 + 11 * 12.4}
            cy={DASH.y + 196 - (r.history[11] - 30) * 1.15}
            r="4"
            fill="#ffb547"
          />
          <rect x={DASH.x + 16} y={DASH.y + 206} width="62" height="8" rx="4" fill="#dff3fb" />
          <rect x={DASH.x + 16} y={DASH.y + 206} width={(r.gas / 20) * 62} height="8" rx="4" fill={r.gas > 16 ? "#ffb547" : "#22c7f5"} />
          <text x={DASH.x + 86} y={DASH.y + 214} fill="#52667a" fontSize="10.5" fontFamily="Hanken Grotesk, sans-serif">
            gas within limit
          </text>
        </motion.g>
      </svg>
    </figure>
  );
}

export default SignalConsole;

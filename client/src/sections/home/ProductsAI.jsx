import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { LuFingerprint, LuWind, LuBrainCircuit, LuCheck, LuRadio } from "react-icons/lu";
import Container from "../../components/Container";
import Button from "../../components/Button";
import FillText from "../../components/FillText";

/*
  Product showcase: pick a product (tabs auto-cycle) and see the device with its
  key features on the left and a small live console of what it does on the right.
  Console numbers are illustrative demo data.
*/
const products = [
  {
    key: "bio",
    icon: LuFingerprint,
    title: "Biometric attendance",
    tagline: "Our own attendance terminal, with the app and payroll reports around it.",
    img: "/photos/device-biometric.webp",
    points: ["Fingerprint, face & RFID", "IN/OUT with location", "Automatic salary reports"],
  },
  {
    key: "gas",
    icon: LuWind,
    title: "Gas leak detection",
    tagline: "A detector that raises the alarm on site and on your phone at the same moment.",
    img: "/photos/device-gas.webp",
    points: ["Continuous monitoring", "Audible & visual alarm", "Live dashboard readings"],
  },
  {
    key: "ai",
    icon: LuBrainCircuit,
    title: "AI on your data",
    tagline: "Vision, forecasting and document AI added where it saves real hours.",
    img: "/photos/ai.webp",
    points: ["Computer vision", "Forecasting models", "Chatbots & document AI"],
  },
];

const DURATION = 7000;

/* ---------- live consoles (demo data) ---------- */

const PEOPLE = ["Staff #1042", "Staff #2210", "Staff #0877", "Staff #1566", "Staff #3301", "Staff #0419"];
const METHODS = ["Fingerprint", "Face", "RFID"];
/* minutes after 9:00 AM → "09:21" (newest entry always on top) */
const clock = (m) => `${String(9 + Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

function AttendanceConsole({ reduce }) {
  const [rows, setRows] = useState(() =>
    [0, 1, 2, 3].map((i) => ({ id: i, who: PEOPLE[i], how: METHODS[i % 3], dir: i % 2 ? "OUT" : "IN", time: clock(21 - i * 3) })),
  );
  const [count, setCount] = useState(128);
  useEffect(() => {
    if (reduce) return;
    let n = 4;
    const id = setInterval(() => {
      n += 1;
      setRows((r) => [{ id: n, who: PEOPLE[n % PEOPLE.length], how: METHODS[n % 3], dir: n % 3 ? "IN" : "OUT", time: clock(21 + (n - 3) * 2) }, ...r].slice(0, 4));
      setCount((c) => c + 1);
    }, 1700);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[12.5px] font-semibold text-white/55">Present today · Site A</p>
          <p className="mt-1 font-display text-[2.4rem] font-semibold leading-none text-white tabular-nums">{count}</p>
        </div>
        <span className="rounded-full bg-[#22c55e]/15 px-2.5 py-1 text-[12px] font-semibold text-[#4ade80]">Synced</span>
      </div>
      {/* fixed height: rows slide through without the list (and the page) changing size */}
      <ul className="relative mt-5 flex h-[188px] flex-col gap-2 overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map((r) => (
            <motion.li
              key={r.id}
              layout
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.4 }}
              className="flex h-[41px] shrink-0 items-center gap-3 rounded-xl bg-white/[.05] px-3.5 ring-1 ring-white/10"
            >
              <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${r.dir === "IN" ? "bg-brand/20 text-brand" : "bg-white/10 text-white/70"}`}>{r.dir}</span>
              <span className="flex-1 whitespace-nowrap text-[14px] font-semibold text-white">{r.who}</span>
              <span className="hidden text-[12.5px] text-white/55 sm:inline">{r.how}</span>
              <span className="text-[12.5px] tabular-nums text-white/70">{r.time}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function GasConsole({ reduce, sizer = false }) {
  const gid = sizer ? "gas-fill-sizer" : "gas-fill";
  const [pts, setPts] = useState(() => Array.from({ length: 28 }, (_, i) => 18 + Math.sin(i / 2) * 4));
  useEffect(() => {
    if (reduce) return;
    let t = 28;
    const id = setInterval(() => {
      t += 1;
      const spike = t % 22 > 15 && t % 22 < 20 ? 40 : 0; // a short leak every few seconds
      setPts((p) => [...p.slice(1), 16 + Math.sin(t / 2) * 4 + Math.random() * 3 + spike]);
    }, 450);
    return () => clearInterval(id);
  }, [reduce]);
  const now = Math.round(pts[pts.length - 1]);
  const alert = now > 40;
  const path = pts.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (pts.length - 1)) * 300} ${100 - Math.min(v, 95)}`).join(" ");
  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[12.5px] font-semibold text-white/55">LPG level · Kitchen block</p>
          <p className="mt-1 font-display text-[2.4rem] font-semibold leading-none text-white tabular-nums">
            {now}
            <span className="ml-1.5 text-[14px] font-semibold text-white/55">ppm</span>
          </p>
        </div>
        <motion.span
          animate={alert && !reduce ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
          transition={{ duration: 0.6, repeat: alert ? Infinity : 0 }}
          className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${alert ? "bg-[#ef4444]/20 text-[#f87171]" : "bg-[#22c55e]/15 text-[#4ade80]"}`}
        >
          {alert ? "Leak alarm" : "Normal"}
        </motion.span>
      </div>
      <svg viewBox="0 0 300 100" className="mt-5 h-[140px] w-full overflow-visible" aria-hidden="true">
        {[25, 50, 75].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(255,255,255,.08)" />
        ))}
        <line x1="0" x2="300" y1="60" y2="60" stroke="#f87171" strokeDasharray="4 5" strokeOpacity=".7" />
        <text x="298" y="56" textAnchor="end" fill="#f87171" fontSize="9" opacity=".8">alarm threshold</text>
        <path d={`${path} L300 100 L0 100 Z`} fill={`url(#${gid})`} />
        <path d={path} fill="none" stroke={alert ? "#f87171" : "#12b0e6"} strokeWidth="2" strokeLinejoin="round" />
        <defs>
          <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#12b0e6" stopOpacity=".35" />
            <stop offset="1" stopColor="#12b0e6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function AiConsole({ reduce }) {
  const boxes = [
    { l: "8%", t: "18%", w: "30%", h: "62%", label: "Person 0.97" },
    { l: "52%", t: "30%", w: "34%", h: "40%", label: "Screen 0.92" },
  ];
  const bars = [
    { label: "Documents read", v: 94 },
    { label: "Forecast accuracy", v: 88 },
    { label: "Tasks automated", v: 72 },
  ];
  return (
    <div>
      <div className="relative h-[130px] overflow-hidden rounded-xl ring-1 ring-white/10">
        <img src="/photos/ai.webp" alt="" className="size-full object-cover opacity-80" />
        {boxes.map((b, i) => (
          <motion.div
            key={b.label}
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.4, duration: 0.5 }}
            className="absolute rounded-md border-2 border-brand"
            style={{ left: b.l, top: b.t, width: b.w, height: b.h }}
          >
            <span className="absolute -top-5 left-0 whitespace-nowrap rounded bg-brand px-1.5 text-[10.5px] font-bold text-white">{b.label}</span>
          </motion.div>
        ))}
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 h-8 bg-[linear-gradient(180deg,transparent,rgba(18,176,230,.45),transparent)]"
            animate={{ top: ["-20%", "100%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>
      <ul className="mt-4 space-y-2.5">
        {bars.map((b, i) => (
          <li key={b.label}>
            <div className="flex justify-between text-[12.5px]">
              <span className="text-white/70">{b.label}</span>
              <span className="font-semibold text-white tabular-nums">{b.v}%</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-[linear-gradient(90deg,#0a7fb0,#12b0e6)]"
                initial={reduce ? false : { width: 0 }}
                animate={{ width: `${b.v}%` }}
                transition={{ delay: 0.4 + i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const consoles = { bio: AttendanceConsole, gas: GasConsole, ai: AiConsole };

/* title, tagline and live console for one product */
function ProductPanel({ p, reduce, sizer = false }) {
  const Console = consoles[p.key];
  return (
    <>
      <h3 className="text-[1.6rem] font-semibold tracking-[-0.02em] text-white">{p.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-7 text-white/70">{p.tagline}</p>
                  <div className="mt-6 rounded-2xl bg-[#060d1a]/80 p-5 ring-1 ring-white/10">
                    <p className="mb-4 flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-brand">
                      <LuRadio aria-hidden="true" className="size-3.5" /> Live console
                      <span className="font-medium normal-case tracking-normal text-white/40">· demo data</span>
                    </p>
                    <Console reduce={reduce} sizer={sizer} />
                  </div>
    </>
  );
}


/* ---------- product stage ---------- */

const SPOTS = ["left-0 top-[8%]", "right-0 top-[40%]", "left-[4%] bottom-[8%]"];

function DeviceStage({ p, reduce }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      {/* glow and rotating rings */}
      <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-brand/30 blur-[70px]" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full border border-dashed border-brand/40"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <div aria-hidden="true" className="absolute inset-[18%] rounded-full border border-white/10" />
      <AnimatePresence mode="wait">
        <motion.div
          key={p.key}
          initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-[22%]"
        >
          <motion.img
            src={p.img}
            alt={p.title}
            className="size-full rounded-[28px] object-cover shadow-[0_40px_60px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/15"
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </AnimatePresence>
      {/* feature callouts around the device */}
      {p.points.map((pt, i) => (
        <motion.span
          key={p.key + pt}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 + i * 0.15, duration: 0.5 }}
          className={`absolute ${SPOTS[i]} flex items-center gap-2 rounded-full bg-[#0b1626]/85 px-3 py-1.5 text-[12.5px] font-semibold text-white shadow-lg ring-1 ring-white/15 backdrop-blur-md`}
        >
          <span className="grid size-4 place-items-center rounded-full bg-brand text-white">
            <LuCheck aria-hidden="true" className="size-2.5" />
          </span>
          {pt}
        </motion.span>
      ))}
    </div>
  );
}

function ProductsAI() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: "-25% 0px -25% 0px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);

  // auto-advance through the products while visible and not hovered
  useAnimationFrame((_, delta) => {
    if (reduce || paused || !inView) return;
    const next = progress.get() + delta / DURATION;
    if (next >= 1) {
      progress.set(0);
      setActive((a) => (a + 1) % products.length);
    } else progress.set(next);
  });

  const pick = (i) => {
    progress.set(0);
    setActive(i);
  };
  const p = products[active];

  return (
    <section ref={ref} className="theme-dark relative overflow-hidden bg-night-2 py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" />
      <div aria-hidden="true" className="absolute -left-40 top-0 size-[520px] rounded-full bg-brand/15 blur-[120px]" />
      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2.5 text-[14px] font-semibold text-brand-deep">
              <span aria-hidden="true" className="size-2 rotate-45 rounded-[2px] bg-brand" />
              Sedulous products & AI
            </p>
            <FillText
              text="Hardware and AI, engineered around your operations"
              className="mt-5 max-w-2xl text-[2rem] font-semibold leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.6rem]"
            />
          </div>
          <p className="max-w-md text-[16.5px] leading-7 text-slate lg:justify-self-end">
            We design the devices, write the software around them and add AI where it genuinely helps — so data from
            the field turns into decisions.
          </p>
        </div>

        <div className="mt-12" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {/* product tabs */}
          <div role="tablist" aria-label="Sedulous products" className="grid gap-3 sm:grid-cols-3">
            {products.map(({ key, icon: Icon, title }, i) => {
              const on = i === active;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pick(i)}
                  className={`relative flex items-center gap-3 overflow-hidden rounded-2xl px-4 py-3.5 text-left ring-1 transition-colors duration-300 ${
                    on ? "bg-white/[.08] ring-brand/60" : "bg-white/[.03] ring-white/10 hover:bg-white/[.06]"
                  }`}
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors ${on ? "bg-brand text-white" : "bg-white/10 text-brand"}`}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className={`text-[15.5px] font-semibold ${on ? "text-white" : "text-white/70"}`}>{title}</span>
                  {on && !reduce && (
                    <motion.span aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand" />
                  )}
                </button>
              );
            })}
          </div>

          {/* stage: device on the left, live console on the right */}
          <div role="tabpanel" className="mt-6 grid items-center gap-10 rounded-[24px] bg-white/[.03] p-6 ring-1 ring-white/10 sm:p-10 lg:grid-cols-2 lg:gap-14">
            <DeviceStage p={p} reduce={reduce} />
            {/* every product's panel sits in the same grid cell (hidden) so the box is always as
                tall as the tallest one, and switching tabs never moves the page below */}
            <div className="grid">
              {products.map((x) => (
                <div key={x.key} aria-hidden="true" className="pointer-events-none invisible [grid-area:1/1]">
                  <ProductPanel p={x} reduce sizer />
                </div>
              ))}
              <div className="[grid-area:1/1]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={p.key}
                    initial={reduce ? false : { opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.45 }}
                  >
                    <ProductPanel p={p} reduce={reduce} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <Button to="/contact" variant="light" arrow>
                  Book a product demo
                </Button>
                <Button to="/services/iot-development" variant="on-photo">
                  Discover IoT solutions
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ProductsAI;

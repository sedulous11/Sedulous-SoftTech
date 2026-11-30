import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowUpRight } from "react-icons/lu";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import Spotlight from "../../components/Spotlight";
import ServiceIcon from "../../components/ServiceIcon";
import { services } from "../../data/site";

const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

/* ---- small illustrations, one per service ---- */

function BrowserArt() {
  const lines = [
    ["text-glow", "const", " app = express();"],
    ["text-signal", "app.get", "('/api/orders', auth, list);"],
    ["text-glow", "await", " Order.find({ status: 'paid' });"],
    ["text-mist", "//", " React + Node + MongoDB"],
  ];
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-void/80">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 rounded-md bg-white/5 px-3 py-1 text-[11px] text-mist">yourcompany.com</span>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-[1fr_1.2fr]">
        <div className="space-y-2">
          <div className="h-16 rounded-lg bg-gradient-to-br from-glow/40 to-glow/5" />
          <div className="h-2 w-4/5 rounded bg-white/15" />
          <div className="h-2 w-3/5 rounded bg-white/10" />
          <div className="mt-3 h-6 w-24 rounded-full bg-glow/70" />
        </div>
        <pre className="overflow-hidden font-[ui-monospace,monospace] text-[11.5px] leading-6 text-snow/80">
          {lines.map(([c, k, rest], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.25 }}
            >
              <span className={c}>{k}</span>
              {rest}
            </motion.div>
          ))}
        </pre>
      </div>
    </div>
  );
}

function SignalArt() {
  return (
    <svg viewBox="0 0 320 90" className="mt-6 h-20 w-full" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="28" cy="45" r="10" fill="none" stroke="#22c7f5" strokeOpacity={0.6 - i * 0.18} className="origin-[28px_45px] animate-ping" style={{ animationDelay: `${i * 0.5}s`, animationDuration: "2.4s" }} />
      ))}
      <circle cx="28" cy="45" r="7" fill="#22c7f5" />
      <path d="M44 45 H120 L140 20 L160 70 L180 30 L196 45 H292" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
      <path d="M44 45 H120 L140 20 L160 70 L180 30 L196 45 H292" fill="none" stroke="#22c7f5" strokeWidth="2.5" className="signal-path" />
      <rect x="292" y="31" width="26" height="28" rx="6" fill="none" stroke="#ffb547" strokeWidth="2" />
      <circle cx="305" cy="45" r="4" fill="#ffb547" className="live-dot" />
    </svg>
  );
}

function NeuralArt() {
  const L = [
    [20, [20, 50, 80]],
    [70, [10, 37, 63, 90]],
    [120, [30, 70]],
  ];
  const nodes = L.flatMap(([x, ys]) => ys.map((y) => [x, y]));
  return (
    <svg viewBox="0 0 140 100" className="mt-6 h-24 w-full" aria-hidden="true">
      {L.slice(0, -1).flatMap(([x, ys], li) =>
        ys.flatMap((y) =>
          L[li + 1][1].map((y2) => (
            <line key={`${x}${y}${y2}`} x1={x} y1={y} x2={L[li + 1][0]} y2={y2} stroke="rgba(34,199,245,.22)" />
          )),
        ),
      )}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill={i % 3 === 0 ? "#22c7f5" : "#13304a"} stroke="#22c7f5" className={i % 3 === 0 ? "live-dot" : ""} style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </svg>
  );
}

function PhoneArt() {
  return (
    <div className="mt-6 flex justify-center" aria-hidden="true">
      <div className="relative h-28 w-16 rounded-[14px] border-2 border-white/20 p-1.5">
        <div className="h-full rounded-lg bg-gradient-to-b from-glow/40 to-transparent" />
        <span className="absolute -right-10 top-4 rounded-full bg-signal px-2 py-0.5 text-[10px] font-bold text-void">+1</span>
        <span className="absolute -left-12 bottom-5 rounded-lg bg-white/10 px-2 py-1 text-[10px] text-snow">synced</span>
      </div>
    </div>
  );
}

function BarsArt() {
  const bars = [38, 52, 44, 66, 58, 74, 69, 88, 80, 96, 90, 100];
  return (
    <div className="flex h-28 items-end gap-2 sm:gap-3" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className={`flex-1 rounded-t-md ${i === bars.length - 1 ? "bg-signal" : "bg-gradient-to-t from-glow/20 to-glow/80"}`}
        />
      ))}
    </div>
  );
}

function Tile({ slug, className = "", children, wide = false }) {
  const s = bySlug[slug];
  return (
    <Spotlight className={`group rounded-[28px] ${className}`}>
      <Link to={`/services/${s.slug}`} className="flex h-full flex-col p-7 sm:p-8">
        <div className={wide ? "grid items-end gap-8 md:grid-cols-[0.9fr_1.1fr]" : "flex h-full flex-col"}>
          <div>
            <div className="flex items-start justify-between">
              <span className="grid size-11 place-items-center rounded-2xl bg-glow/10 text-glow ring-1 ring-glow/20">
                <ServiceIcon name={s.icon} className="size-5" />
              </span>
              <LuArrowUpRight aria-hidden="true" className="size-5 text-mist transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-glow" />
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-[-0.01em] sm:text-2xl">{s.title}</h3>
            <p className="mt-3 text-[15px] leading-7 text-mist">{s.short}</p>
          </div>
          <div className={wide ? "" : "mt-auto"}>{children}</div>
        </div>
      </Link>
    </Spotlight>
  );
}

function ServicesBento() {
  return (
    <section className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          kicker="What we build"
          title="One team for the whole system"
          intro="A device in the field, an app in a worker's hand, a dashboard in the office. We build every layer, so the pieces work together from day one."
        />
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Tile slug="web-development" className="lg:col-span-2 lg:row-span-2">
            <BrowserArt />
          </Tile>
          <Tile slug="iot-development" className="lg:col-span-2">
            <SignalArt />
          </Tile>
          <Tile slug="ai-ml-development">
            <NeuralArt />
          </Tile>
          <Tile slug="mobile-app-development">
            <PhoneArt />
          </Tile>
          <Tile slug="data-science-and-analytics" className="md:col-span-2 lg:col-span-4" wide>
            <BarsArt />
          </Tile>
        </div>
      </Container>
    </section>
  );
}

export default ServicesBento;

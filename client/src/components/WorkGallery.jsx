import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { LuArrowUpRight } from "react-icons/lu";
import { Laptop, Phone } from "./Devices";

/*
  Interactive gallery of real screens and devices from our projects.
  Tiles come in different sizes (wide web dashboards, tall phone pairs, single
  phones and device photos) packed into an uneven grid. Pointing at a tile lifts
  it, spreads its phones apart and brings up a caption, while a small "view case
  study" label follows the cursor. The type filter reshuffles the tiles smoothly.
*/

const TYPES = ["All", "Web apps", "Android apps", "IoT & hardware"];

/* size: wide = 2 columns x 3 rows, pair = 2 x 4, tall = 1 x 4, short = 1 x 3 */
const tiles = [
  { id: "pric-web", kind: "laptop", src: ["/work/screen-pric-web.webp"], size: "wide", type: "Web apps", title: "PRIC clinic system", label: "Healthcare · Web dashboard", to: "/portfolio/pric" },
  { id: "sac", kind: "phones", src: ["/work/screen-sac.webp", "/work/screen-sac1.webp"], size: "pair", type: "Android apps", title: "SAC app", label: "Railways · Android", to: "/portfolio/sac-samastipur" },
  { id: "bio-device", kind: "photo", src: ["/photos/device-biometric.webp"], size: "tall", type: "IoT & hardware", title: "Biometric terminal", label: "Workforce · Our own hardware", to: "/portfolio/biometric" },
  { id: "crosscheck", kind: "phones", src: ["/work/screen-crosscheck.webp"], size: "tall", type: "Android apps", title: "CrossCheck", label: "Workforce · Android", to: "/portfolio/crosscheck" },
  { id: "smpc", kind: "phones", src: ["/work/screen-smpc.webp"], size: "tall", type: "Android apps", title: "SMPC", label: "Railways · Android", to: "/portfolio/smpc" },
  { id: "pric-app", kind: "phones", src: ["/work/screen-pric1.webp", "/work/screen-pric2.webp"], size: "pair", type: "Android apps", title: "PRIC staff app", label: "Healthcare · Android", to: "/portfolio/pric" },
  { id: "bio-app", kind: "phones", src: ["/work/screen-biometric1.webp", "/work/screen-biometric2.webp"], size: "pair", type: "Android apps", title: "Biometric attendance app", label: "Workforce · Android + IoT", to: "/portfolio/biometric" },
  { id: "gas", kind: "photo", src: ["/photos/device-gas.webp"], size: "short", type: "IoT & hardware", title: "Gas leak detector", label: "Our own product · IoT", to: "/services/iot-development" },
  { id: "crosscheck-scan", kind: "phones", src: ["/work/screen-crosscheck_scan.webp"], size: "short", type: "Android apps", title: "CrossCheck QR scan", label: "Workforce · Android", to: "/portfolio/crosscheck" },
  { id: "smpc-2", kind: "phones", src: ["/work/screen-smpc1.webp"], size: "short", type: "Android apps", title: "SMPC login", label: "Railways · Android", to: "/portfolio/smpc" },
];

const span = {
  wide: "col-span-2 row-span-3",
  pair: "col-span-2 row-span-4",
  tall: "col-span-1 row-span-4",
  short: "col-span-1 row-span-3",
};

function TileArt({ t }) {
  if (t.kind === "photo")
    return <img src={t.src[0]} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />;
  if (t.kind === "laptop")
    return (
      <div className="absolute inset-x-[8%] top-1/2 -translate-y-[56%] transition-transform duration-700 group-hover:-translate-y-[60%] group-hover:scale-[1.04]">
        <Laptop src={t.src[0]} alt="" />
      </div>
    );
  const two = t.src.length > 1;
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {t.src.map((src, i) => (
        <div
          key={src}
          className={`w-[36%] max-w-[150px] transition-transform sm:w-[42%] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            two
              ? i === 0
                ? "relative z-10 -mr-[6%] -rotate-[5deg] group-hover:-translate-x-3 group-hover:-rotate-[9deg]"
                : "relative mt-10 rotate-[5deg] group-hover:translate-x-3 group-hover:rotate-[9deg]"
              : t.size === "short"
                ? "w-[50%] max-w-[124px] group-hover:-translate-y-2"
                : "w-[64%] max-w-[160px] group-hover:-translate-y-2"
          }`}
        >
          <Phone src={src} alt="" />
        </div>
      ))}
    </div>
  );
}

function WorkGallery() {
  const reduce = useReducedMotion();
  const [type, setType] = useState("All");
  const [hover, setHover] = useState(null);
  const shown = tiles.filter((t) => type === "All" || t.type === type);

  /* the label that trails the cursor */
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 });
  const follow = (e) => {
    x.set(e.clientX + 18);
    y.set(e.clientY + 18);
  };

  return (
    <div>
      <LayoutGroup>
        <div role="group" aria-label="Filter the gallery by type" className="inline-flex flex-wrap gap-1.5 rounded-[22px] border border-line bg-panel p-1.5 sm:rounded-full">
          {TYPES.map((f) => {
            const on = type === f;
            const n = f === "All" ? tiles.length : tiles.filter((t) => t.type === f).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setType(f)}
                className={`relative rounded-full px-4 py-2 text-[14.5px] font-semibold transition-colors sm:px-5 ${on ? "text-white" : "text-slate hover:text-ink"}`}
              >
                {on && <motion.span layoutId="gallery-filter" aria-hidden="true" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative inline-flex items-center gap-2">
                  {f}
                  <span className={`rounded-full px-1.5 text-[11.5px] font-bold ${on ? "bg-white/25" : "bg-night-2 text-slate"}`}>{n}</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <motion.ul layout className="mt-10 grid grid-flow-dense auto-rows-[78px] grid-cols-2 gap-3 sm:auto-rows-[92px] sm:grid-cols-3 sm:gap-4 lg:grid-cols-4" onMouseMove={follow}>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((t) => (
            <motion.li
              key={t.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={span[t.size]}
            >
              <Link
                to={t.to}
                onMouseEnter={() => setHover(t)}
                onMouseLeave={() => setHover(null)}
                className="group relative block size-full overflow-hidden rounded-[22px] bg-night-2 ring-1 ring-line transition-[box-shadow,translate] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(9,20,40,.55)] focus-visible:ring-4 focus-visible:ring-brand/30"
              >
                <span aria-hidden="true" className="dots absolute inset-0 opacity-70" />
                <span aria-hidden="true" className="absolute -right-12 -top-12 size-40 rounded-full bg-brand/15 blur-2xl transition-transform duration-700 group-hover:scale-150" />
                <TileArt t={t} />
                {/* caption: always on touch screens, slides up on hover elsewhere */}
                <span className="absolute inset-x-2.5 bottom-2.5 rounded-2xl bg-[#0e1f3d]/85 px-4 py-3 text-white backdrop-blur-md transition-all duration-500 [@media(hover:hover)]:translate-y-[120%] [@media(hover:hover)]:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="block text-[14.5px] font-semibold leading-tight">{t.title}</span>
                  <span className="mt-0.5 block text-[12px] text-white/70">{t.label}</span>
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {/* cursor-following label (mouse and trackpad only) */}
      <AnimatePresence>
        {hover && !reduce && (
          <motion.div
            key="follow"
            aria-hidden="true"
            style={{ left: sx, top: sy }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed z-[200] hidden items-center gap-2 rounded-full bg-brand px-4 py-2 text-[13px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(22,88,216,.9)] [@media(hover:hover)]:flex"
          >
            {hover.to.startsWith("/portfolio") ? "View case study" : "See the service"}
            <LuArrowUpRight className="size-4" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default WorkGallery;

import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { LuArrowRight, LuClock } from "react-icons/lu";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

/*
  Articles as glass panels stacked in 3D (the CupidCoder blog deck): the front
  story flies past the camera and the next one comes forward every few seconds.
  Click the front panel to read it, or a panel behind to bring it forward.
  An Overview / Index switch shows them as a plain list instead.
*/
const EASE = [0.22, 1, 0.36, 1];
const AUTO_MS = 3800;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const GHOSTS = [
  { kicker: "Sedulous journal", big: "More notes\ncoming soon" },
  { kicker: "From the workshop", big: "Software,\ndevices & data" },
];

function useDeckScale() {
  const get = () => {
    if (typeof window === "undefined") return { k: 1, mobile: false };
    const w = window.innerWidth;
    return { k: w < 768 ? clamp(w / 1440, 0.55, 1) : clamp(w / 1000, 0.75, 1.05), mobile: w < 768 };
  };
  const [s, setS] = useState(get);
  useEffect(() => {
    const on = () => setS(get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return s;
}

function DeckPanel({ index, pos, count, scale, post, ghost, onSelect, onHover, focused }) {
  const { k, mobile } = scale;
  const X = (mobile ? 110 : 240) * k;
  const Y = (mobile ? 80 : 84) * k;
  const Z = (mobile ? 300 : 300) * k;
  const dist = (v) => (ghost ? index : ((((index - v + 1) % count) + count) % count) - 1);
  const transform = useTransform(pos, (v) => {
    const d = dist(v);
    const z = -d * Z + (d < 0 ? -d * 260 * k : 0);
    return `translate3d(${d * X}px, ${-d * Y}px, ${z}px) rotateY(-30deg) rotateX(4deg)`;
  });
  const opacity = useTransform(pos, (v) => {
    const d = dist(v);
    const base = d >= 0 ? clamp(1 - d * 0.15, 0.2, 1) : clamp(1 + d * 1.5, 0, 1);
    return ghost ? base : base * clamp((count - 1 - d) / 0.6, 0, 1);
  });
  const shade = useTransform(pos, (v) => clamp(dist(v) * 0.17, 0, 0.7));
  const zIndex = useTransform(pos, (v) => Math.round(100 - dist(v) * 10));
  const pe = useTransform(pos, (v) => (dist(v) < -0.45 ? "none" : "auto"));
  const w = mobile ? Math.min(290, 270 * k * 1.95) : 520 * k;
  const h = w * 0.64;

  const content = (
    <>
      {post ? (
        <>
          <img src={post.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-tr from-[#050c18]/90 via-[#050c18]/30 to-transparent" />
        </>
      ) : (
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(18,176,230,.22),transparent_60%),radial-gradient(ellipse_at_80%_90%,rgba(127,220,255,.14),transparent_60%)]" />
      )}
      <span className="deck-glass absolute inset-0" />
      <span className="absolute left-4 right-4 top-4 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-brand shadow-[0_0_8px_#12b0e6]" />
          {post ? post.category : ghost.kicker}
        </span>
        <span>{post ? post.readTime : ""}</span>
      </span>
      <span
        className={`absolute bottom-4 left-4 right-6 whitespace-pre-line text-left font-display font-semibold leading-[1.05] tracking-tight text-white ${
          mobile ? "text-[1.05rem]" : "text-[clamp(1.05rem,2vw,1.8rem)]"
        }`}
      >
        {post ? post.title : ghost.big}
      </span>
      <motion.span style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-[#050c18]" />
    </>
  );

  return (
    <motion.div
      className="absolute left-0 top-0 [transform-style:preserve-3d]"
      style={{ transform, opacity, zIndex, pointerEvents: pe, width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2 }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ opacity: 0, x: 220 * k, rotateY: -50, scale: 0.9 }}
        whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.3, delay: 0.15 + Math.max(0, index) * 0.12, ease: EASE }}
      >
        {post ? (
          <button
            type="button"
            onClick={() => onSelect(index)}
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            onFocus={() => onHover(true)}
            onBlur={() => onHover(false)}
            aria-label={focused ? `Read: ${post.title}` : `Bring "${post.title}" to the front`}
            className={`deck-panel group relative block h-full w-full overflow-hidden rounded-xl text-left ${focused ? "is-focused" : ""}`}
          >
            {content}
          </button>
        ) : (
          <div aria-hidden="true" className="deck-panel relative h-full w-full overflow-hidden rounded-xl">
            {content}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function TitleReveal({ text }) {
  const words = text.split(" ");
  return (
    <span aria-label={text} className="block">
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.1em] align-top [margin-bottom:-0.1em]">
          <motion.span className="inline-block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 0.6, delay: i * 0.035, ease: EASE }}>
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function IndexList({ items, className = "" }) {
  return (
    <ol className={`divide-y divide-white/[0.08] ${className}`}>
      {items.map((post, i) => (
        <motion.li key={post.slug} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * i, duration: 0.5, ease: EASE }}>
          <Link to={`/blog/${post.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.05] sm:px-6">
            <span className="min-w-0">
              <span className="block font-display text-[1.05rem] font-semibold text-white transition-colors group-hover:text-brand sm:text-lg">{post.title}</span>
              <span className="mt-0.5 block text-[12.5px] text-white/50">
                {post.category} · {post.readTime}
              </span>
            </span>
            <span className="grid size-9 place-items-center rounded-full border border-white/15 text-white/70 transition duration-300 group-hover:-rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
              <LuArrowRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
        </motion.li>
      ))}
    </ol>
  );
}

function BlogDeck({ posts }) {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const scale = useDeckScale();
  const stage = useRef(null);
  const [step, setStep] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [mode, setMode] = useState("overview");
  const N = posts.length;
  const active = ((step % N) + N) % N;
  const inView = useInView(stage, { amount: 0.35 });
  const pos = useSpring(0, { stiffness: 70, damping: 18, mass: 0.6 });
  useEffect(() => {
    pos.set(step);
  }, [step, pos]);
  const paused = hovering || mode === "index" || !inView || reduce;
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setStep((s) => s + 1), AUTO_MS);
    return () => clearTimeout(id);
  }, [paused, step]);

  const onSelect = (i) => (i === active ? navigate(`/blog/${posts[i].slug}`) : setStep((s) => s + ((i - active + N) % N)));
  const current = posts[active];
  const anchor = scale.mobile ? { left: "50%", top: "46%" } : { left: "52%", top: "52%" };

  const toggle = (
    <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] p-1 backdrop-blur-md" role="group" aria-label="Blog view">
      {["overview", "index"].map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => {
            setMode(m);
            setHovering(false);
          }}
          aria-pressed={mode === m}
          className={`relative rounded-full px-4 py-1.5 text-[13px] font-semibold capitalize transition-colors ${mode === m ? "text-white" : "text-white/55 hover:text-white"}`}
        >
          {mode === m && <motion.span layoutId="blog-mode" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
          <span className="relative">{m}</span>
        </button>
      ))}
    </div>
  );

  if (reduce)
    return (
      <section className="theme-dark border-y border-line bg-night-2 py-20">
        <Container>
          <SectionHeading kicker="News & insights" title="All articles" />
          <IndexList items={posts} className="mt-10 rounded-[18px] border border-white/10 bg-white/[0.03]" />
        </Container>
      </section>
    );

  return (
    <section className="theme-dark relative border-y border-line bg-night-2">
      <div ref={stage} className="relative flex h-[100svh] min-h-[640px] max-h-[900px] flex-col overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_45%,rgba(18,176,230,.14),transparent_55%),radial-gradient(ellipse_at_85%_15%,rgba(127,220,255,.1),transparent_45%)]" />
          <div className="dots absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000_10%,transparent_70%)]" />
        </div>

        <Container className="pointer-events-none relative z-[200] w-full pt-16 sm:pt-20 [&_*]:pointer-events-auto">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading kicker="News & insights" title="Browse our articles" />
            <div className="hidden sm:block">{toggle}</div>
          </div>
        </Container>

        {/* the 3D deck */}
        <motion.div
          className="absolute inset-0 [perspective:1500px]"
          animate={{ opacity: mode === "index" ? 0.2 : 1, filter: mode === "index" ? "blur(6px)" : "blur(0px)" }}
          transition={{ duration: 0.6 }}
          aria-hidden={mode === "index" || undefined}
          style={{ pointerEvents: mode === "index" ? "none" : "auto" }}
        >
          <div className="absolute [transform-style:preserve-3d]" style={anchor}>
            {[...GHOSTS].reverse().map((g, j) => (
              <DeckPanel key={g.kicker} index={N + GHOSTS.length - 1 - j} pos={pos} count={N} scale={scale} ghost={g} />
            ))}
            {posts.map((post, i) => (
              <DeckPanel key={post.slug} index={i} pos={pos} count={N} scale={scale} post={post} onSelect={onSelect} onHover={setHovering} focused={i === active} />
            ))}
          </div>
        </motion.div>

        {/* Index view */}
        <div className="pointer-events-none relative z-[150] flex min-h-0 flex-1 items-center py-6">
          <AnimatePresence>
            {mode === "index" && (
              <motion.div className="w-full" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.4, ease: EASE }}>
                <Container>
                  <div className="pointer-events-auto ml-auto max-w-2xl overflow-hidden rounded-[18px] border border-white/10 bg-[#0a1424]/75 backdrop-blur-xl">
                    <IndexList items={posts} />
                  </div>
                </Container>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* focused story */}
        <Container className="pointer-events-none relative z-[200] w-full pb-10">
          <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <AnimatePresence mode="wait">
              {mode === "overview" && (
                <motion.div
                  key={current.slug}
                  className="pointer-events-auto w-full max-w-md rounded-[18px] border border-white/12 bg-[#0a1424]/70 p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)] backdrop-blur-xl sm:p-6"
                  onMouseEnter={() => setHovering(true)}
                  onMouseLeave={() => setHovering(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <p className="flex flex-wrap items-center gap-x-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                    <span className="text-brand">{current.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <LuClock aria-hidden="true" className="size-3" />
                      {current.readTime}
                    </span>
                  </p>
                  <h3 className="mt-2 font-display text-[1.25rem] font-semibold leading-tight text-white sm:text-[1.45rem]">
                    <TitleReveal text={current.title} />
                  </h3>
                  <p className="mt-2 hidden text-[14.5px] leading-6 text-white/70 sm:line-clamp-2">{current.excerpt}</p>
                  <Link to={`/blog/${current.slug}`} className="group mt-4 inline-flex items-center gap-3 text-[14.5px] font-semibold text-white">
                    <span className="grid size-9 place-items-center rounded-full border border-white/20 bg-white/5 transition duration-500 group-hover:-rotate-45 group-hover:border-brand group-hover:bg-brand">
                      <LuArrowRight aria-hidden="true" className="size-4" />
                    </span>
                    Read article
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="pointer-events-auto self-end sm:hidden">{toggle}</div>
          </div>
        </Container>

        {/* which story is in front */}
        <div aria-hidden="true" className="absolute right-4 top-1/2 z-[200] hidden -translate-y-1/2 flex-col gap-2 lg:flex">
          {posts.map((p, i) => (
            <span key={p.slug} className={`w-0.5 rounded-full transition-all duration-500 ${i === active ? "h-8 bg-brand" : "h-3 bg-white/20"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogDeck;

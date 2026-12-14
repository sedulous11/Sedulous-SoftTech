import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuSearch, LuArrowUpRight, LuLayers, LuBriefcase, LuMail, LuNewspaper } from "react-icons/lu";
import PageHeader, { GlassCard } from "../components/PageHeader";
import Container from "../components/Container";
import Button from "../components/Button";
import { Stagger, StaggerItem } from "../components/Reveal";
import Seo from "../components/Seo";
import { services, projects } from "../data/site";
import { articles } from "../lib/blog";

/* everything a lost visitor might be looking for */
const index = [
  ...services.map((s) => ({ title: s.title, kind: "Service", to: `/services/${s.slug}` })),
  ...projects.map((p) => ({ title: p.title, kind: "Project", to: `/portfolio/${p.slug}` })),
  ...articles.map((a) => ({ title: a.title, kind: "Article", to: `/blog/${a.slug}` })),
  { title: "About us", kind: "Page", to: "/about" },
  { title: "Careers", kind: "Page", to: "/careers" },
  { title: "Contact", kind: "Page", to: "/contact" },
];

const quick = [
  { to: "/services", label: "Services", text: "Web, mobile, IoT, AI and data", icon: LuLayers },
  { to: "/portfolio", label: "Our work", text: "Systems in daily use", icon: LuBriefcase },
  { to: "/blog", label: "Blog", text: "Notes from the workshop", icon: LuNewspaper },
  { to: "/contact", label: "Contact", text: "Talk to the team", icon: LuMail },
];

/* header panel: a signal line that drops out and comes back, drawn in the brand blue */
function LostSignal() {
  const reduce = useReducedMotion();
  const d = "M10 70 H70 L85 40 L100 100 L115 70 H150 M200 70 H230 L245 30 L262 110 L278 70 H330";
  return (
    <GlassCard className="p-6">
      <p className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white/55">Error 404 · signal lost</p>
      <svg viewBox="0 0 340 140" className="mt-4 w-full" aria-hidden="true">
        <motion.path
          d={d}
          fill="none"
          stroke="#8db0f4"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut", repeat: reduce ? 0 : Infinity, repeatDelay: 1.2 }}
        />
        {[160, 175, 190].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy="70"
            r="3.5"
            fill="#8db0f4"
            animate={reduce ? undefined : { opacity: [0.15, 1, 0.15] }}
            transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
          />
        ))}
      </svg>
      <p className="mt-3 text-[14px] text-white/70">We couldn't find that address, but everything else is one click away.</p>
    </GlassCard>
  );
}

function NotFound() {
  const [q, setQ] = useState("");
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? index.filter((i) => i.title.toLowerCase().includes(t)).slice(0, 6) : [];
  }, [q]);

  return (
    <>
      <Seo title="Page not found" noindex />
      <PageHeader
        image="/photos/laptop-work.webp"
        crumbs={[{ label: "Page not found" }]}
        title="This page got lost on the way"
        intro="The link may be old or mistyped. Search below, or jump to one of the main pages."
        aside={<LostSignal />}
      >
        <div className="mt-9 grid gap-3 sm:flex sm:flex-wrap">
          <Button to="/" arrow>
            Go to home page
          </Button>
          <Button to="/services" variant="on-photo">
            View services
          </Button>
        </div>
      </PageHeader>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <label className="flex items-center gap-3 rounded-2xl border border-line bg-panel px-5 py-4 shadow-[0_16px_36px_-24px_rgba(9,20,40,.45)] transition-all focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/15">
              <LuSearch aria-hidden="true" className="size-5 text-slate" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search services, projects and articles"
                aria-label="Search the site"
                className="min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-slate/70"
              />
            </label>
            <AnimatePresence initial={false}>
              {q.trim() && (
                <motion.ul
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="card mt-3 divide-y divide-line overflow-hidden rounded-2xl"
                  aria-live="polite"
                >
                  {hits.length ? (
                    hits.map((h) => (
                      <li key={h.to}>
                        <Link to={h.to} className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-brand-soft">
                          <span>
                            <span className="block text-[12px] font-semibold text-brand-deep">{h.kind}</span>
                            <span className="block text-[15px] font-semibold text-ink">{h.title}</span>
                          </span>
                          <LuArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-slate transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="px-5 py-4 text-[15px] text-slate">Nothing matches "{q.trim()}" yet. Try a shorter word.</li>
                  )}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
            {quick.map(({ to, label, text, icon: Icon }) => (
              <StaggerItem key={to}>
                <Link to={to} className="card card-lift group flex h-full items-start gap-4 rounded-[18px] p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-deep transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-[16px] font-semibold text-ink">{label}</span>
                    <span className="mt-0.5 block text-[14px] text-slate">{text}</span>
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}

export default NotFound;

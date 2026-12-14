import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Container from "./Container";
import FillText from "./FillText";
import { Reveal } from "./Reveal";

/* Frosted card that floats on the header photo (used for the right-hand panel) */
export function GlassCard({ children, className = "", solid = false }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[20px] ${solid ? "bg-[#0c1a34]/90" : "bg-[#0c1a34]/55"} ${/(^|\s)p-\d/.test(className) ? "" : "p-6"} text-white ring-1 ring-white/15 backdrop-blur-xl shadow-[0_30px_70px_-30px_rgba(0,0,0,.8)] ${className}`}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
      {children}
    </div>
  );
}

/*
  Inner-page header: real photo with a navy fade so white text stays readable,
  plus the homepage's light beam, aurora streak and dot texture. An optional
  `aside` floats on the right on large screens.
*/
function PageHeader({ title, intro, crumbs = [], children, aside, asideOnPhone = false, image = "/photos/office.webp" }) {
  const reduce = useReducedMotion();
  return (
    <section className="theme-dark relative isolate overflow-hidden bg-night">
      <img src={image} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full animate-kenburns object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,16,30,.95)_0%,rgba(7,16,30,.8)_48%,rgba(7,16,30,.55)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-night to-transparent" />
      {/* soft cyan light beam from the top left */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[140%] w-[380px] rotate-[28deg] bg-[linear-gradient(180deg,rgba(22,88,216,.35),transparent_70%)] blur-3xl" />
      <div aria-hidden="true" className="dots absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(70%_80%_at_80%_40%,#000,transparent)]" />
      <div aria-hidden="true" className="aurora -z-10 opacity-60" />

      <Container className={`relative pb-16 pt-32 sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-44 ${aside ? "grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <ol className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/[.06] px-4 py-1.5 ring-1 ring-white/10 backdrop-blur">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-white/40">/</span>
                  {c.to ? (
                    <Link to={c.to} className="hover:text-white transition-colors">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-brand">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <FillText
            as="h1"
            text={title}
            className="mt-6 max-w-3xl text-[2.4rem] font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-[3.4rem] lg:text-[3.9rem]"
          />
          <Reveal delay={0.25}>
            {intro && <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 md:text-xl md:leading-9">{intro}</p>}
            {children}
          </Reveal>
        </div>
        {aside && (
          <motion.div
            className={`${asideOnPhone ? "" : "hidden"} w-full sm:block sm:max-w-md lg:max-w-none`}
            initial={reduce ? false : { opacity: 0, y: 40, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {aside}
            </motion.div>
          </motion.div>
        )}
      </Container>
      {/* glowing rule where the header meets the page */}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent" />
    </section>
  );
}

export default PageHeader;

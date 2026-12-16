import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { LuArrowUpRight, LuPlus } from "react-icons/lu";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import ServiceIcon from "../../components/ServiceIcon";
import SwipeDeck from "../../components/SwipeDeck";
import { services } from "../../data/site";

/*
  Service list in rows. On desktop, hovering a row shows that service's photo,
  which follows the cursor (the hover effect used on appzime.com).
*/
function ServiceRows() {
  const [hovered, setHovered] = useState(null);
  const [onButton, setOnButton] = useState(false);
  const listRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });

  // the preview follows the cursor but stops short of the right-hand column,
  // so it never covers the "View details" buttons
  const onMove = (e) => {
    const list = listRef.current?.getBoundingClientRect();
    const limit = list ? list.right - 190 - 300 : Infinity;
    x.set(Math.min(e.clientX + 24, limit));
    y.set(e.clientY - 110);
  };

  return (
    <section className="relative py-20 sm:py-24 lg:py-28" onMouseMove={onMove}>
      <Container>
        <SectionHeading
          kicker="Our services"
          title="Complete IT solutions for every need"
          intro="We don't just write code — we build complete systems that help organisations run better, from the device in the field to the dashboard in the office."
        />

        <ul ref={listRef} className="mt-16 hidden border-t border-line lg:block" onMouseLeave={() => setHovered(null)}>
          {services.map((s) => (
            <motion.li
              key={s.slug}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHovered(s.slug)}
              className="group relative grid gap-6 border-b border-line py-10 transition-colors duration-500 md:grid-cols-[1.1fr_1.3fr_auto] md:items-start md:gap-10"
            >
              <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-ink/[.04] to-transparent transition-transform duration-700 group-hover:scale-x-100" />
              <div className="flex items-center gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-ink/15 text-ink transition-all duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <ServiceIcon name={s.icon} className="size-6" />
                </span>
                <h3 className="text-[1.6rem] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[2rem]">{s.title}</h3>
              </div>
              <div>
                <p className="max-w-lg text-[16.5px] leading-7 text-slate">{s.intro}</p>
                <ul className="mt-4 space-y-2">
                  {s.offerings.slice(0, 3).map((o) => (
                    <li key={o.title} className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                      <LuPlus aria-hidden="true" className="size-4 text-brand" />
                      {o.title}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={`/services/${s.slug}`}
                onMouseEnter={() => setOnButton(true)}
                onMouseLeave={() => setOnButton(false)}
                className="inline-flex items-center gap-1.5 justify-self-start rounded-full border border-ink/20 px-5 py-2.5 text-[15px] font-semibold text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-night"
              >
                View details <LuArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* phones and tablets: photo cards you can swipe (two columns on tablets) */}
        <SwipeDeck from="md" grid="md:grid-cols-2 md:gap-5" label="Our services" className="mt-10 lg:hidden">
          {services.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className="card group flex h-full flex-col overflow-hidden rounded-[20px]">
              <div className="relative h-40 overflow-hidden">
                <img src={s.photo} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#091428]/70 to-transparent" />
                <span className="absolute bottom-3 left-4 grid size-11 place-items-center rounded-xl bg-brand text-white shadow-[0_10px_24px_-8px_rgba(22,88,216,.9)]">
                  <ServiceIcon name={s.icon} className="size-5" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[1.3rem] font-semibold tracking-[-0.02em] text-ink">{s.title}</h3>
                <p className="mt-2 line-clamp-3 text-[14.5px] leading-6 text-slate">{s.intro}</p>
                <ul className="mt-4 space-y-1.5">
                  {s.offerings.slice(0, 3).map((o) => (
                    <li key={o.title} className="flex items-center gap-2 text-[14px] font-semibold text-ink">
                      <LuPlus aria-hidden="true" className="size-4 text-brand" />
                      {o.title}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14.5px] font-semibold text-brand-deep">
                  View details <LuArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </SwipeDeck>
      </Container>

      {/* cursor-following preview (desktop, fine pointer only) */}
      <AnimatePresence>
        {hovered && !onButton && (
          <motion.div
            aria-hidden="true"
            style={{ left: sx, top: sy }}
            initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none fixed z-40 hidden h-[200px] w-[300px] overflow-hidden rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,.9)] ring-1 ring-ink/20 [@media(pointer:fine)]:lg:block"
          >
            <AnimatePresence mode="popLayout">
              <motion.img
                key={hovered}
                src={services.find((s) => s.slug === hovered)?.photo}
                alt=""
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ServiceRows;

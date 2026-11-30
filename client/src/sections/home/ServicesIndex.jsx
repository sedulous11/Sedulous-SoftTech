import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowUpRight } from "react-icons/lu";
import Container from "../../components/Container";
import ServiceIcon from "../../components/ServiceIcon";
import { services } from "../../data/site";

/* Interactive list: one service open at a time, showing what it includes */
function ServicesIndex() {
  const [active, setActive] = useState(services[0].slug);

  return (
    <section className="py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">
            One team for the whole system
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            Most of our projects cross boundaries — a device in the field, an app in a worker's hand
            and a dashboard in the office. We build all of it, so the pieces work together from day
            one.
          </p>
          <Link to="/services" className="link mt-7 inline-block">
            Explore all services
          </Link>
        </div>

        <ul className="border-t border-line">
          {services.map((s) => {
            const open = s.slug === active;
            return (
              <li key={s.slug} className="border-b border-line">
                <h3 className="font-sans">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setActive(s.slug)}
                    onMouseEnter={() => setActive(s.slug)}
                    className="group flex w-full items-center gap-5 py-6 text-left"
                  >
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-300 ${
                        open ? "bg-ink text-brand" : "bg-fog text-ink"
                      }`}
                    >
                      <ServiceIcon name={s.icon} className="size-[22px]" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-2xl font-semibold tracking-[-0.01em] text-ink sm:text-[1.75rem]">
                        {s.title}
                      </span>
                      <span className="mt-1 block text-[15px] leading-6 text-muted">{s.short}</span>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 sm:pl-[68px]">
                        <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                          {s.offerings.map((o) => (
                            <li key={o.title} className="flex items-center gap-2.5 text-[15px] text-ink">
                              <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                              {o.title}
                            </li>
                          ))}
                        </ul>
                        <Link
                          to={`/services/${s.slug}`}
                          className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-deep hover:text-ink"
                        >
                          {s.title} in detail <LuArrowUpRight aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

export default ServicesIndex;

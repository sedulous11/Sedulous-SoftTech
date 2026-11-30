import { motion, useReducedMotion } from "framer-motion";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import ServiceIcon from "../../components/ServiceIcon";
import { services } from "../../data/site";
import { serviceFlow } from "../../data/extra";

const ease = [0.22, 1, 0.36, 1];

/*
  Services overview: how the five practices connect, as one pipeline.
  A pulse travels along the line from "Collect" to "Automate". Each step jumps to its card below.
*/
function ServiceFlow() {
  const reduce = useReducedMotion();
  const steps = serviceFlow.map((f) => ({ ...f, s: services.find((x) => x.slug === f.slug) })).filter((f) => f.s);
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          center
          kicker="Services overview"
          title="Five services that work as one system"
          intro="Most of our projects connect several of them: devices collect, apps act, platforms manage, analytics explain and AI automates."
        />
        <div className="relative mt-14 sm:mt-16">
          {/* the connecting line (horizontal on large screens, vertical below) */}
          <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-9 hidden h-0.5 bg-line lg:block" />
          <span aria-hidden="true" className="absolute bottom-9 left-9 top-9 w-0.5 bg-line lg:hidden" />
          {!reduce && (
            <>
              <motion.span
                aria-hidden="true"
                className="absolute top-[31px] hidden size-4 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_18px_4px_rgba(18,176,230,.7)] lg:block"
                animate={{ left: ["10%", "90%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute left-[31px] size-4 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_18px_4px_rgba(18,176,230,.7)] lg:hidden"
                animate={{ top: ["4%", "96%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
              />
            </>
          )}
          <ol className="relative grid gap-6 lg:grid-cols-5 lg:gap-4">
            {steps.map(({ slug, step, text, s }, i) => (
              <motion.li
                key={slug}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease }}
              >
                <a href={`#${slug}`} className="group flex gap-5 lg:flex-col lg:items-center lg:text-center">
                  <span className="relative grid size-[72px] shrink-0 place-items-center rounded-[22px] border border-line bg-panel text-brand-deep shadow-[0_14px_30px_-18px_rgba(10,26,47,.4)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-transparent group-hover:bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)] group-hover:text-white group-hover:shadow-[0_18px_34px_-12px_rgba(18,176,230,.9)]">
                    <ServiceIcon name={s.icon} className="size-7" />
                  </span>
                  <span className="pt-1 lg:pt-0">
                    <span className="block text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-deep lg:mt-5">{step}</span>
                    <span className="mt-1 block font-display text-[1.15rem] font-semibold text-ink transition-colors group-hover:text-brand-deep">{s.title}</span>
                    <span className="mt-1.5 block text-[14.5px] leading-6 text-slate">{text}</span>
                  </span>
                </a>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export default ServiceFlow;

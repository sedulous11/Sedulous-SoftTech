import { motion, useReducedMotion } from "framer-motion";
import Container from "../../components/Container";
import RollingCounter from "../../components/RollingCounter";

/*
  Office photo with a 2x2 stats panel overlapping it.
  The photo eases in from a slight zoom, the panel rises over it and the
  four stats arrive one after another. Colours follow the theme tokens.
*/

const items = [
  { value: "10+", label: "Years", text: "building software, devices and AI for organisations that can't afford downtime." },
  { value: "150+", label: "Projects", text: "delivered across web, mobile, IoT and data — many still running in the field." },
  { value: "10+", label: "Industries", text: "from railways and government to healthcare, security services and e-commerce." },
  { value: "2", label: "Products", text: "designed in-house: a biometric attendance terminal and a gas leak detector." },
];

const ease = [0.22, 1, 0.36, 1];

function StatCards() {
  const reduce = useReducedMotion();
  const view = { once: true, amount: 0.3 };

  return (
    <section className="pb-28">
      <Container>
        <div className="grid items-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <motion.div
            className="relative h-[260px] overflow-hidden rounded-[24px] sm:h-[380px] lg:h-[560px] lg:rounded-[28px]"
            initial={reduce ? false : { clipPath: "inset(8% 8% 8% 8% round 28px)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
            viewport={view}
            transition={{ duration: 1.1, ease }}
          >
            <motion.img
              src="/photos/office.webp"
              alt="The Sedulous SoftTech team at work in the Noida office"
              loading="lazy"
              className="h-full w-full object-cover"
              initial={reduce ? false : { scale: 1.12 }}
              whileInView={{ scale: 1 }}
              viewport={view}
              transition={{ duration: 1.6, ease }}
            />
          </motion.div>

          <motion.div
            className="relative z-10 mx-3 -mt-16 grid grid-cols-2 overflow-hidden rounded-[24px] border border-line bg-panel shadow-[0_40px_80px_-40px_rgba(14,31,61,.35)] sm:mx-8 sm:-mt-24 lg:mx-0 lg:-ml-20 lg:mt-0 lg:rounded-[28px]"
            initial={reduce ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
          >
            {items.map(({ value, label, text }, i) => (
              <motion.div
                key={label}
                className="border-line p-4 odd:border-r sm:p-8 lg:p-9 [&:nth-child(-n+2)]:border-b"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={view}
                transition={{ duration: 0.6, ease, delay: 0.45 + i * 0.12 }}
              >
                <p className="text-[13px] font-semibold text-brand-deep">{label}</p>
                <p className="mt-3 font-display text-[2.3rem] font-semibold leading-none tracking-[-0.04em] text-ink sm:text-[3.4rem]">
                  <RollingCounter value={value} />
                </p>
                <p className="mt-3 text-[13px] leading-5 text-slate sm:mt-4 sm:text-[14.5px] sm:leading-7">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default StatCards;

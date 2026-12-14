import { motion, useReducedMotion } from "framer-motion";
import { LuAward, LuBadgeCheck, LuStar, LuHandshake } from "react-icons/lu";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./Reveal";

/*
  Awards & recognition: each entry sits inside a laurel drawn in line art that
  traces itself in, with a medal that turns on hover. Renders nothing until
  entries are added in data/extra.js, so no invented credentials ever appear.
*/
const icons = { Award: LuAward, Certification: LuBadgeCheck, Recognition: LuStar, Partnership: LuHandshake };

function Laurel() {
  const reduce = useReducedMotion();
  const leaves = [0, 1, 2, 3, 4];
  const leaf = (i, side) => {
    const a = (side * (28 + i * 26) * Math.PI) / 180;
    const cx = 60 + Math.sin(a) * 42;
    const cy = 64 - Math.cos(a) * 42 * -1;
    const rot = side * (28 + i * 26) + (side > 0 ? 40 : -40);
    return <ellipse key={`${side}-${i}`} cx={cx} cy={cy} rx="5" ry="10" transform={`rotate(${rot} ${cx} ${cy})`} />;
  };
  return (
    <motion.svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="absolute inset-0 size-full text-brand"
      initial={reduce ? false : { opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.path
        d="M36 100 A 46 46 0 0 1 22 40 M84 100 A 46 46 0 0 0 98 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <g fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.1">
        {leaves.map((i) => leaf(i, -1))}
        {leaves.map((i) => leaf(i, 1))}
      </g>
    </motion.svg>
  );
}

function Awards({ items, kicker = "Awards & recognition", title = "Recognised for the work" }) {
  if (!items?.length) return null;
  return (
    <section className="border-y border-line bg-soft py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading kicker={kicker} title={title} />
        <Stagger className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-4" gap={0.1}>
          {items.map((a) => {
            const Icon = icons[a.kind] ?? LuAward;
            return (
              <StaggerItem key={a.title}>
                <div className="card group flex h-full flex-col items-center rounded-[20px] p-4 text-center sm:rounded-[24px] sm:p-7 transition-transform duration-500 hover:-translate-y-1.5">
                  <div className="relative size-24 sm:size-32">
                    <Laurel />
                    <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full sm:size-16 bg-brand text-white shadow-[0_14px_30px_-10px_rgba(22,88,216,.9)] transition-transform duration-700 group-hover:rotate-[360deg]">
                      {a.logo ? <img src={a.logo} alt="" className="size-10 rounded-full object-contain" /> : <Icon aria-hidden="true" className="size-7" />}
                    </span>
                  </div>
                  <span className="mt-4 rounded-full bg-brand-soft px-3 py-1 text-[12px] font-bold text-brand-deep">{a.kind}</span>
                  <h3 className="mt-3 text-[14.5px] font-semibold leading-snug text-ink sm:mt-4 sm:text-[1.1rem]">{a.title}</h3>
                  <p className="mt-auto pt-3 text-[12.5px] text-slate sm:pt-4 sm:text-[14px]">
                    {a.by}
                    {a.year && <span className="text-slate/70"> · {a.year}</span>}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}

export default Awards;

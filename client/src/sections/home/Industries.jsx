import { useState } from "react";
import {
  LuTrainFront, LuLandmark, LuFactory, LuHeartPulse, LuWallet, LuShield, LuGraduationCap, LuCog, LuShoppingCart, LuPlane, LuArrowRight,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import Button from "../../components/Button";
import { Reveal } from "../../components/Reveal";

/*
  Expanding panels. One sector is open at a time; pointing at (or tapping,
  or tabbing to) another panel opens it. Desktop: panels sit side by side and
  the open one grows wide. Below lg: panels stack and the open one grows tall.
  Sectors with a photo open on the photo; the rest open on a navy panel.
*/
const items = [
  { icon: LuTrainFront, name: "Railways", text: "Field apps, attendance and verification systems used daily across railway divisions.", photo: "/photos/hero-train.webp" },
  { icon: LuLandmark, name: "Government", text: "Secure portals and record systems for departments." },
  { icon: LuFactory, name: "PSUs", text: "Workforce, asset and reporting tools for public-sector units." },
  { icon: LuHeartPulse, name: "Healthcare", text: "Patient management and clinic software for doctors." },
  { icon: LuWallet, name: "Fintech", text: "Dashboards, payments and data tools for financial teams." },
  { icon: LuShield, name: "Security services", text: "Biometric attendance and salary automation for guard teams.", photo: "/photos/device-biometric.webp" },
  { icon: LuGraduationCap, name: "Education", text: "School websites, admissions and student management." },
  { icon: LuShoppingCart, name: "E-commerce", text: "Online stores with payments, inventory and orders." },
  { icon: LuCog, name: "Manufacturing", text: "IoT sensors, gas detection and plant monitoring.", photo: "/photos/device-gas.webp" },
  { icon: LuPlane, name: "Travel", text: "Booking, itinerary and customer apps for travel firms." },
];

function Panel({ item, open, onOpen, index, reduce }) {
  const { icon: Icon, name, text, photo } = item;
  const id = `industry-${index}`;
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : index * 0.05 }}
      onMouseMove={onOpen}
      style={{ flexGrow: open ? 7 : 1 }}
      className={`relative min-w-0 basis-0 overflow-hidden rounded-[20px] transition-[flex-grow,background-color,border-color] duration-700 ease-[cubic-bezier(.22,1,.36,1)] max-lg:flex-none ${
        open
          ? "border border-transparent bg-[#0e1f3d] max-lg:h-[340px]"
          : "border border-line bg-panel hover:border-brand/40 max-lg:h-[68px]"
      } max-lg:transition-[height]`}
    >
      {/* collapsed face: the whole panel is a button */}
      <button
        type="button"
        onClick={onOpen}
        onFocus={onOpen}
        aria-expanded={open}
        aria-controls={id}
        className={`absolute inset-0 z-10 flex items-center gap-4 px-4 text-left transition-opacity duration-300 lg:flex-col lg:items-center lg:px-0 lg:py-5 ${
          open ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
        tabIndex={open ? -1 : 0}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-deep lg:size-11">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="whitespace-nowrap text-[15.5px] font-semibold text-ink lg:mt-auto lg:rotate-180 lg:[writing-mode:vertical-rl]">{name}</span>
      </button>

      {/* open face */}
      <div
        id={id}
        aria-hidden={!open}
        className={`absolute inset-0 transition-opacity duration-500 ${open ? "opacity-100 delay-200" : "pointer-events-none opacity-0"}`}
      >
        {photo ? (
          <>
            <img src={photo} alt="" loading="lazy" className={`absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-out ${open ? "scale-100" : "scale-110"}`} />
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,31,61,0)_25%,rgba(14,31,61,.6)_60%,rgba(14,31,61,.94)_100%)]" />
          </>
        ) : (
          <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_0%,#1f4fae_0%,#14305f_38%,#0e1f3d_75%)]" />
        )}
        <div className="absolute inset-x-6 bottom-6 w-[min(30rem,calc(100%-3rem))] sm:inset-x-8 sm:bottom-8">
          <span className="grid size-12 place-items-center rounded-[14px] bg-brand text-white shadow-[0_10px_24px_-8px_rgba(22,88,216,.9)]">
            <Icon aria-hidden="true" className="size-6" />
          </span>
          <h3 className="mt-4 font-display text-[1.75rem] font-semibold leading-tight text-white sm:text-[2rem]">{name}</h3>
          <p className="mt-2 text-[15px] leading-7 text-white/80">{text}</p>
          <Link
            to="/contact"
            tabIndex={open ? 0 : -1}
            className="group mt-4 inline-flex items-center gap-2 text-[14.5px] font-semibold text-white"
          >
            Talk to us about {name.toLowerCase() === "psus" ? "PSUs" : name.toLowerCase()}
            <LuArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.li>
  );
}

function Industries() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionHeading kicker="Industries" title="Solving real problems across every major sector" />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-lg text-[16.5px] leading-7 text-slate">
                From our office in Noida we build and support systems for teams across India.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Button to="/contact" variant="outline" arrow className="shrink-0">
              Discuss your industry
            </Button>
          </Reveal>
        </div>

        <ul className="mt-12 flex flex-col gap-2.5 lg:mt-14 lg:h-[460px] lg:flex-row">
          {items.map((item, i) => (
            <Panel key={item.name} item={item} index={i} open={i === active} onOpen={() => setActive(i)} reduce={reduce} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default Industries;

import {
  LuTrainFront, LuLandmark, LuFactory, LuHeartPulse, LuWallet, LuShield, LuGraduationCap, LuCog, LuShoppingCart, LuPlane, LuArrowUpRight,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import Button from "../../components/Button";
import Tilt from "../../components/Tilt";
import IndiaMap from "../../components/art/IndiaMap";
import { Stagger, StaggerItem } from "../../components/Reveal";

/*
  Bento layout: photo cards for the sectors we have real work in, and smaller
  cards with their own accent colour for the rest. `span` sets the card size.
*/
const items = [
  { icon: LuTrainFront, name: "Railways", text: "Field apps, attendance and verification systems used daily across railway divisions.", photo: "/photos/hero-train.webp", span: "big", stat: "Our biggest sector" },
  { icon: LuLandmark, name: "Government", text: "Secure portals and record systems for departments.", hue: "#6366f1" },
  { icon: LuFactory, name: "PSUs", text: "Workforce, asset and reporting tools for public-sector units.", hue: "#f59e0b" },
  { icon: LuHeartPulse, name: "Healthcare", text: "Patient management and clinic software for doctors.", hue: "#f43f5e" },
  { icon: LuWallet, name: "Fintech", text: "Dashboards, payments and data tools for financial teams.", hue: "#10b981" },
  { icon: LuShield, name: "Security services", text: "Biometric attendance and salary automation for guard teams.", photo: "/photos/device-biometric.webp", span: "wide" },
  { icon: LuGraduationCap, name: "Education", text: "School websites, admissions and student management.", hue: "#8b5cf6" },
  { icon: LuShoppingCart, name: "E-commerce", text: "Online stores with payments, inventory and orders.", hue: "#ec4899" },
  { icon: LuCog, name: "Manufacturing", text: "IoT sensors, gas detection and plant monitoring.", photo: "/photos/device-gas.webp", span: "wide" },
  { icon: LuPlane, name: "Travel", text: "Booking, itinerary and customer apps for travel firms.", hue: "#0ea5e9", span: "wide" },
];

const spanCls = {
  big: "col-span-2 row-span-2 min-h-[320px] lg:min-h-0",
  wide: "col-span-2",
  undefined: "",
};

/* a spotlight that follows the pointer inside the card */
const track = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function PhotoCard({ item }) {
  const { icon: Icon, name, text, photo, span, stat } = item;
  const big = span === "big";
  return (
    <Link
      to="/contact"
      className="theme-dark group relative flex h-full min-h-[200px] flex-col justify-end overflow-hidden rounded-[20px] p-6 ring-1 ring-line"
    >
      <img src={photo} alt="" loading="lazy" className="absolute inset-0 size-full scale-[1.08] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.16]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,12,24,.05)_0%,rgba(5,12,24,.55)_45%,rgba(5,12,24,.94)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(120deg,rgba(18,176,230,.35),transparent_55%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      {stat && (
        <span className="absolute left-6 top-6 rounded-full bg-[#fff]/15 px-3 py-1 text-[12.5px] font-semibold text-white ring-1 ring-white/25 backdrop-blur-md">{stat}</span>
      )}
      <span className="absolute right-6 top-6 grid size-10 place-items-center rounded-full bg-[#fff] text-[#0a1424] transition-all duration-500 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
        <LuArrowUpRight aria-hidden="true" className="size-5" />
      </span>
      <div className="relative">
        <span className={`grid place-items-center rounded-xl bg-brand text-white shadow-[0_10px_24px_-8px_rgba(18,176,230,.9)] ${big ? "size-14" : "size-11"}`}>
          <Icon aria-hidden="true" className={big ? "size-7" : "size-5"} />
        </span>
        <h3 className={`mt-4 font-semibold tracking-[-0.02em] text-white ${big ? "text-[1.9rem]" : "text-[1.25rem]"}`}>{name}</h3>
        <p className={`mt-1.5 max-w-md text-white/80 ${big ? "text-[16px] leading-7" : "text-[14px] leading-6"}`}>{text}</p>
      </div>
    </Link>
  );
}

function AccentCard({ item }) {
  const { icon: Icon, name, text, hue, span } = item;
  const wide = span === "wide";
  return (
    <Tilt className="h-full" max={6}>
      <Link
        to="/contact"
        onMouseMove={track}
        style={{ "--hue": hue }}
        className={`card group relative flex h-full min-h-[200px] overflow-hidden rounded-[20px] p-4 sm:p-5 ${wide ? "flex-row items-center gap-5" : "flex-col"}`}
      >
        {/* colour glow in the corner that blooms on hover */}
        <span
          aria-hidden="true"
          className="absolute -right-10 -top-10 size-32 rounded-full opacity-25 blur-2xl transition-all duration-700 group-hover:scale-[2.2] group-hover:opacity-35"
          style={{ background: "var(--hue)" }}
        />
        {/* pointer spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(220px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, var(--hue) 16%, transparent), transparent 70%)" }}
        />
        {/* corner bracket that grows on hover */}
        <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-3.5 size-4 border-r border-t transition-all duration-500 group-hover:size-7" style={{ borderColor: "color-mix(in srgb, var(--hue) 55%, transparent)" }} />
        {/* fine ring pattern behind the icon */}
        <svg aria-hidden="true" viewBox="0 0 120 120" className={`absolute text-ink/[.07] transition-transform duration-[1.2s] group-hover:rotate-90 ${wide ? "-left-6 top-1/2 size-36 -translate-y-1/2" : "-left-8 -top-8 size-36"}`} fill="none" stroke="currentColor">
          <circle cx="60" cy="60" r="20" />
          <circle cx="60" cy="60" r="36" strokeDasharray="3 5" />
          <circle cx="60" cy="60" r="52" />
        </svg>

        <span
          className="relative grid size-12 shrink-0 place-items-center rounded-[14px] text-white transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg]"
          style={{
            background: "linear-gradient(145deg, var(--hue), color-mix(in srgb, var(--hue) 60%, #000))",
            boxShadow: "0 12px 24px -10px var(--hue)",
          }}
        >
          <Icon aria-hidden="true" className="size-6" />
        </span>
        <div className={`relative ${wide ? "flex-1" : "mt-auto pt-6"}`}>
          <h3 className="flex items-center gap-1.5 whitespace-nowrap text-[1rem] font-semibold text-ink sm:text-[1.08rem]">
            {name}
            <LuArrowUpRight
              aria-hidden="true"
              className="size-4 -translate-x-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
              style={{ color: "var(--hue)" }}
            />
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-5 text-slate">{text}</p>
        </div>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
          style={{ background: "var(--hue)" }}
        />
      </Link>
    </Tilt>
  );
}

function Industries() {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[1fr_260px] lg:grid-cols-[1fr_300px]">
          <div>
            <SectionHeading kicker="Industries" title="Solving real problems across every major sector" />
            <p className="mt-5 max-w-lg text-[16.5px] leading-7 text-slate">
              From our office in Noida we build and support systems for teams across India.
            </p>
            <Button to="/contact" variant="outline" arrow className="mt-8">
              Discuss your industry
            </Button>
          </div>
          <IndiaMap className="mx-auto max-w-[260px] md:max-w-none" />
        </div>
        <Stagger className="mt-14 grid grid-flow-dense grid-cols-2 gap-4 md:grid-cols-3 lg:auto-rows-[200px] lg:grid-cols-4" gap={0.05}>
          {items.map((item) => (
            <StaggerItem key={item.name} className={spanCls[item.span]}>
              {item.photo ? <PhotoCard item={item} /> : <AccentCard item={item} />}
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export default Industries;

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import { Phone } from "../../components/Devices";
import { services } from "../../data/site";

const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

/* ---------- illustrations ---------- */

function WebArt() {
  return (
    <div className="absolute inset-x-8 bottom-0 top-10 sm:inset-x-12">
      <div className="h-full overflow-hidden rounded-t-2xl bg-white shadow-[0_30px_60px_-20px_rgba(10,37,64,.55)] transition-transform duration-700 ease-out group-hover:-translate-y-3">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 flex-1 rounded-md bg-soft px-3 py-1 text-[11px] text-slate">yourcompany.com</span>
        </div>
        <div className="grid grid-cols-[1.1fr_1fr] gap-4 p-5">
          <div>
            <div className="h-3 w-3/4 rounded-full bg-ink" />
            <div className="mt-2 h-3 w-1/2 rounded-full bg-ink" />
            <div className="mt-4 h-2 w-full rounded-full bg-line" />
            <div className="mt-2 h-2 w-5/6 rounded-full bg-line" />
            <div className="mt-5 h-7 w-28 rounded-full bg-gradient-to-r from-brand to-indigo" />
          </div>
          <div className="relative h-28 overflow-hidden rounded-xl bg-gradient-to-br from-brand via-indigo to-violet">
            <div className="absolute -bottom-6 -right-6 size-24 rounded-full bg-white/25 blur-md" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 px-5 pb-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-xl border border-line p-3">
              <div className="size-6 rounded-lg bg-brand/15" />
              <div className="mt-2 h-2 w-4/5 rounded-full bg-line" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileArt() {
  return (
    <div className="absolute inset-0 flex items-end justify-center gap-4 [perspective:900px]">
      <div className="w-[34%] max-w-[150px] translate-y-[22%] -rotate-6 transition-transform duration-700 ease-out group-hover:translate-y-[12%]">
        <Phone src="/work/screen-crosscheck_scan.webp" alt="" />
      </div>
      <div className="mb-6 w-[34%] max-w-[150px] translate-y-[18%] rotate-6 transition-transform duration-700 ease-out group-hover:translate-y-[6%]">
        <Phone src="/work/screen-biometric2.webp" alt="" />
      </div>
    </div>
  );
}

function IotArt() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute size-28 animate-ping rounded-full border-2 border-white/50"
          style={{ animationDelay: `${i * 0.7}s`, animationDuration: "2.8s" }}
        />
      ))}
      <div className="[transform:rotateX(55deg)_rotateZ(45deg)] transition-transform duration-700 group-hover:[transform:rotateX(50deg)_rotateZ(225deg)]">
        <div className="relative grid size-28 place-items-center rounded-2xl bg-gradient-to-br from-[#16263d] to-ink shadow-[12px_12px_0_#06172a,0_30px_60px_rgba(0,0,0,.35)]">
          <div className="size-14 rounded-lg bg-gradient-to-br from-brand to-indigo shadow-[0_0_30px_rgba(18,165,214,.9)]" />
          {[...Array(4)].map((_, i) => (
            <span key={i} className="absolute -left-2 h-1.5 w-2 rounded-sm bg-amber" style={{ top: `${22 + i * 18}%` }} />
          ))}
          {[...Array(4)].map((_, i) => (
            <span key={`r${i}`} className="absolute -right-2 h-1.5 w-2 rounded-sm bg-amber" style={{ top: `${22 + i * 18}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function AiArt() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative size-40">
        <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff,#b9f1ff_25%,#5b6cff_60%,#2a1b6e)] shadow-[0_0_60px_rgba(163,92,240,.8)] transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 animate-[spin_9s_linear_infinite] rounded-full border border-white/40">
          <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-amber shadow-[0_0_12px_#ffb547]" />
        </div>
        <div className="absolute -inset-5 animate-[spin_14s_linear_infinite_reverse] rounded-full border border-dashed border-white/30">
          <span className="absolute bottom-3 left-2 size-2.5 rounded-full bg-white" />
        </div>
      </div>
    </div>
  );
}

function DataArt() {
  const bars = [40, 62, 48, 75, 66, 88, 100];
  return (
    <div className="absolute inset-x-8 bottom-8 top-10 sm:inset-x-10">
      <div className="glass-light flex h-full flex-col rounded-2xl p-5">
        <p className="text-[12px] font-semibold text-slate">Monthly attendance</p>
        <p className="text-2xl font-extrabold tracking-tight text-ink">
          96.4% <span className="text-[12px] font-bold text-emerald-600">+3.1%</span>
        </p>
        <div className="mt-auto flex h-24 items-end gap-2">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`flex-1 rounded-md ${i === bars.length - 1 ? "bg-gradient-to-t from-amber to-[#ffd38a]" : "bg-gradient-to-t from-brand to-indigo"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- card ---------- */

function ServiceCard({ slug, art: Art, bg, className = "", tall = false }) {
  const s = bySlug[slug];
  return (
    <Link to={`/services/${s.slug}`} className={`card card-lift group flex flex-col overflow-hidden rounded-[30px] ${className}`}>
      <div className={`relative overflow-hidden ${tall ? "h-72 sm:h-80" : "h-64"} ${bg}`}>
        <Art />
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <h3 className="text-2xl font-extrabold tracking-[-0.025em]">{s.title}</h3>
        <p className="mt-2.5 text-[16px] leading-7">{s.short}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-bold text-brand-deep">
          Learn more <LuArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function ServicesShowcase() {
  return (
    <section className="bg-soft py-28 sm:py-36">
      <Container>
        <SectionHeading
          kicker="What we build"
          title="One team for every layer of your system"
          intro="A device in the field, an app in a worker's hand, a dashboard in the office. We design and build all of it, so the pieces work together from day one."
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <ServiceCard slug="web-development" art={WebArt} tall bg="bg-[linear-gradient(135deg,#7fe0ff_0%,#5b6cff_55%,#a35cf0_100%)]" className="lg:col-span-7" />
          <ServiceCard slug="mobile-app-development" art={MobileArt} tall bg="bg-[linear-gradient(160deg,#ffd38a_0%,#ff8fb1_50%,#a35cf0_100%)]" className="lg:col-span-5" />
          <ServiceCard slug="iot-development" art={IotArt} bg="bg-[linear-gradient(150deg,#12a5d6_0%,#0a2540_100%)]" className="lg:col-span-4" />
          <ServiceCard slug="ai-ml-development" art={AiArt} bg="bg-[linear-gradient(150deg,#1b1450_0%,#5b6cff_60%,#a35cf0_100%)]" className="lg:col-span-4" />
          <ServiceCard slug="data-science-and-analytics" art={DataArt} bg="bg-[linear-gradient(150deg,#b9f1ff_0%,#7fe0ff_40%,#12a5d6_100%)]" className="lg:col-span-4" />
        </div>
      </Container>
    </section>
  );
}

export default ServicesShowcase;

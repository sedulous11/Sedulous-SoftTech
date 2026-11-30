import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import ServiceIcon from "../../components/ServiceIcon";
import Button from "../../components/Button";
import { Stagger, StaggerItem } from "../../components/Reveal";
import { services } from "../../data/site";

export function ServiceCard({ s }) {
  return (
    <Link to={`/services/${s.slug}`} className="card card-lift shine group flex h-full flex-col overflow-hidden rounded-[24px]">
      <div className="relative h-52 overflow-hidden">
        <img src={s.photo} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent transition-opacity duration-500 group-hover:opacity-80" />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
      </div>
      <div className="relative flex flex-1 flex-col px-7 pb-7">
        <span className="-mt-7 grid size-14 place-items-center rounded-2xl bg-brand text-white shadow-[0_12px_24px_-8px_rgba(18,165,214,.9)] ring-4 ring-white transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-ink">
          <ServiceIcon name={s.icon} className="size-6" />
        </span>
        <h3 className="mt-5 text-[1.35rem] font-extrabold tracking-[-0.02em]">{s.title}</h3>
        <p className="mt-2.5 text-[15.5px] leading-7">{s.short}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-bold text-brand-deep">
          Learn more <LuArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function ServicesGrid() {
  return (
    <section className="bg-soft py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="What we do"
            title="Services built around your operations"
            intro="Pick a single service or combine them — many of our projects connect devices, apps and dashboards into one system."
          />
          <Button to="/services" variant="outline" arrow className="shrink-0">
            All services
          </Button>
        </div>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <StaggerItem key={s.slug}>
              <ServiceCard s={s} />
            </StaggerItem>
          ))}
          <StaggerItem className="relative flex flex-col justify-center overflow-hidden rounded-[24px] bg-ink p-8 text-white">
            <span aria-hidden="true" className="absolute -right-12 -top-12 size-44 animate-[spin_18s_linear_infinite] rounded-full border-[26px] border-dashed border-brand/25" />
            <h3 className="text-[1.35rem] font-extrabold tracking-[-0.02em] text-white">Not sure what you need?</h3>
            <p className="mt-3 text-[15.5px] leading-7 text-white/75">
              Tell us the problem. We'll suggest the simplest way to solve it — free of charge.
            </p>
            <Button to="/contact" arrow className="mt-7 self-start">
              Talk to an engineer
            </Button>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}

export default ServicesGrid;

import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./Reveal";
import { clients } from "../data/site";

/* Static logo grid (About page). The moving logo arc stays on the homepage. */
function ClientGrid({ title = "Trusted by public-sector and private organisations" }) {
  return (
    <section className="border-y border-line bg-soft py-20 sm:py-24">
      <Container>
        <SectionHeading center kicker="Our clients" title={title} />
        <Stagger className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4" gap={0.05}>
          {clients.map((c) => (
            <StaggerItem key={c.name}>
              <div className="card group flex h-full items-center gap-3.5 rounded-[16px] p-3.5 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 sm:p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#fff] p-1.5 ring-1 ring-line transition-transform duration-500 group-hover:scale-105 sm:size-14">
                  <img src={c.logo} alt="" loading="lazy" className="size-full object-contain grayscale transition duration-500 group-hover:grayscale-0" />
                </span>
                <span className="text-[13.5px] font-semibold leading-snug text-slate transition-colors duration-300 group-hover:text-ink sm:text-[14.5px]">{c.name}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export default ClientGrid;

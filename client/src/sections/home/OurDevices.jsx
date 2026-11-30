import { LuCheck } from "react-icons/lu";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import Button from "../../components/Button";
import { Stagger, StaggerItem } from "../../components/Reveal";
import { devices } from "../../data/site";

function OurDevices() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          center
          kicker="Our products"
          title="Hardware we design and build ourselves"
          intro="Our engineers design the devices and write the software around them, so everything works together out of the box."
        />
        <Stagger as="div" className="mt-16 grid gap-6 lg:grid-cols-2">
          {devices.map((d) => (
            <StaggerItem as="article" key={d.title} className="card card-lift group grid overflow-hidden rounded-[28px] sm:grid-cols-[0.9fr_1.1fr]">
              <div className="relative grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#ffffff_0%,#e4f5fb_60%,#cfeaf5_100%)] p-8">
                <span aria-hidden="true" className="absolute size-56 rounded-full border-2 border-dashed border-brand/25 transition-transform duration-[1.5s] group-hover:rotate-180" />
                <img src={d.photo} alt={d.title} loading="lazy" className="max-h-64 w-auto drop-shadow-[0_24px_30px_rgba(10,37,64,.35)] transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:-rotate-3 group-hover:scale-105" />
              </div>
              <div className="flex flex-col p-7 sm:p-8">
                <h3 className="text-[1.4rem] font-extrabold tracking-[-0.02em]">{d.title}</h3>
                <p className="mt-3 text-[15.5px] leading-7">{d.text}</p>
                <ul className="mt-5 space-y-2.5">
                  {d.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[15px] font-medium text-ink">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-deep">
                        <LuCheck aria-hidden="true" className="size-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button to="/contact" variant="outline" arrow className="mt-auto self-start !mt-7">
                  Request a demo
                </Button>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export default OurDevices;

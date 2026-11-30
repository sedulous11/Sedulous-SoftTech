import { LuSearch, LuPenTool, LuRocket } from "react-icons/lu";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./Reveal";
import { process } from "../data/site";

const icons = [LuSearch, LuPenTool, LuRocket];

function Process() {
  return (
    <section className="bg-soft py-20 sm:py-24 lg:py-32">
      <Container>
        <SectionHeading
          center
          kicker="How we work"
          title="Three stages, no surprises"
          intro="You see a working demo at the end of every stage, so progress is always visible."
        />
        <Stagger as="ol" className="relative mt-16 grid gap-6 md:grid-cols-3" gap={0.15}>
          <span aria-hidden="true" className="absolute left-[18%] right-[18%] top-[64px] hidden border-t-2 border-dashed border-brand/35 md:block" />
          {process.map((step, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={step.title} className="card card-lift group relative rounded-[18px] p-8 text-center">
                <span className="relative mx-auto grid size-16 place-items-center rounded-2xl bg-brand text-white shadow-[0_14px_28px_-10px_rgba(18,165,214,.9)] transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-6 group-hover:bg-night">
                  <Icon aria-hidden="true" className="size-7" />
                </span>
                <h3 className="mt-6 text-xl font-extrabold tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-3 text-[16px] leading-7">{step.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}

export default Process;

import { LuCircleCheck } from "react-icons/lu";
import Container from "../../components/Container";
import Button from "../../components/Button";
import SectionHeading from "../../components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../../components/Reveal";

const points = [
  "IIT-trained engineers with Microsoft and IBM experience",
  "Hardware, software and cloud from one team",
  "Systems running in railway divisions, hospitals and PSUs",
  "Support that continues long after launch",
];

function AboutIntro() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        {/* photo collage */}
        <Reveal y={50} className="group relative pb-16 pr-10 sm:pr-16">
          <img src="/photos/team-meeting.webp" alt="Sedulous team planning a project" loading="lazy" className="aspect-[4/3] w-full rounded-[28px] object-cover shadow-[0_30px_60px_-30px_rgba(10,37,64,.5)] transition-transform duration-700 group-hover:scale-[1.02]" />
          <img src="/photos/developer.webp" alt="Developer working on a dashboard" loading="lazy" className="absolute bottom-0 right-0 aspect-[4/3] w-[52%] rounded-[24px] border-[6px] border-white object-cover shadow-[0_30px_60px_-30px_rgba(10,37,64,.6)] transition-transform duration-700 group-hover:-translate-y-3" />
          <div className="absolute left-6 top-6 animate-[bob_5s_ease-in-out_infinite] rounded-2xl bg-brand px-5 py-4 text-white shadow-[0_16px_30px_-12px_rgba(18,165,214,.9)]">
            <p className="text-4xl font-extrabold leading-none tracking-tight">10+</p>
            <p className="mt-1 text-[13px] font-semibold">years of delivery</p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            kicker="Who we are"
            title="A technology partner, not just a vendor"
            intro="Sedulous SoftTech is a Noida-based software and hardware company led by IIT graduates. We discover, design and deliver technology for organisations that can't afford downtime — and we stay with you after launch."
          />
          <Stagger className="mt-8 space-y-3.5">
            {points.map((p) => (
              <StaggerItem key={p} className="flex gap-3 text-[16px] font-medium text-ink">
                <LuCircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
                {p}
              </StaggerItem>
            ))}
          </Stagger>
          <Button to="/about" variant="dark" arrow className="mt-10">
            More about us
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default AboutIntro;

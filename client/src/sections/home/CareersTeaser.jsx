import Container from "../../components/Container";
import Button from "../../components/Button";
import { Reveal } from "../../components/Reveal";
import ParallaxImg from "../../components/ParallaxImg";
import CareersArt from "../../components/art/CareersArt";
import { jobs } from "../../data/site";

function CareersTeaser() {
  return (
    <section className="pb-28">
      <Container>
        <Reveal className="theme-dark relative grid overflow-hidden rounded-[18px] border border-line bg-night lg:grid-cols-2">
          <div className="relative grid grid-cols-2 gap-2 p-2">
            <ParallaxImg src="/photos/team-meeting.webp" alt="Team planning session" className="col-span-2 h-56 rounded-[14px]" />
            <img src="/photos/developer.webp" alt="Developer at work" loading="lazy" className="h-40 w-full rounded-[14px] object-cover" />
            <CareersArt className="h-40" />
          </div>
          <div className="flex flex-col justify-center p-9 sm:p-12">
            <span className="self-start rounded-full bg-brand px-3.5 py-1 text-[13px] font-bold text-white">We're hiring</span>
            <h2 className="mt-5 text-[2rem] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[2.5rem]">
              Build systems people rely on, every day
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-7 text-slate">
              Work across web, mobile, IoT hardware and AI with IIT-trained engineers in Noida.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {jobs.slice(0, 4).map((j) => (
                <li key={j.title} className="rounded-full border border-line px-3.5 py-1.5 text-[13.5px] text-ink">
                  {j.title}
                </li>
              ))}
            </ul>
            <Button to="/careers" variant="light" arrow magnetic className="mt-8 self-start">
              See open positions
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default CareersTeaser;

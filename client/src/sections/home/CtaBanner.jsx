import Container from "../../components/Container";
import Button from "../../components/Button";
import { Reveal } from "../../components/Reveal";
import ParallaxImg from "../../components/ParallaxImg";
import Grain from "../../components/Grain";
import RocketArt from "../../components/art/RocketArt";

function CtaBanner() {
  return (
    <section className="pb-28">
      <Container>
        <Reveal className="theme-dark grid overflow-hidden rounded-[18px] border border-ink/10 md:grid-cols-2">
          <div className="relative isolate overflow-hidden bg-[radial-gradient(120%_120%_at_0%_0%,#0e8fc0_0%,#08304a_40%,#050c18_100%)] p-9 sm:p-12">
            <div aria-hidden="true" className="aurora -z-10" />
            <Grain />
            <h2 className="text-[1.9rem] font-medium leading-[1.25] tracking-[-0.02em] text-ink sm:text-[2.2rem]">
              You've seen how we helped <strong className="font-bold">Indian Railways</strong>,{" "}
              <strong className="font-bold">PRIC</strong> and <strong className="font-bold">contractor teams</strong> run
              better.
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-7 text-ink/80">
              From paperless field work to automatic salary reports, our engineering goes beyond code to deliver
              results you can measure.
            </p>
            <Button to="/contact" variant="light" magnetic className="mt-9">
              Consult our experts for a roadmap
            </Button>
            <RocketArt className="absolute bottom-4 right-4 hidden w-[170px] xl:block" />
          </div>
          <div className="relative min-h-[300px]">
            <ParallaxImg src="/photos/engineers.webp" alt="Sedulous engineers reviewing plans on site" className="absolute inset-0" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#050c18]/70 to-transparent" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default CtaBanner;

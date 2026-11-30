import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import CaseTile from "../../components/CaseTile";
import Carousel from "../../components/Carousel";
import Button from "../../components/Button";
import { Reveal } from "../../components/Reveal";
import { projects } from "../../data/site";

function WorkSection() {
  return (
    <section className="overflow-hidden bg-soft py-24 sm:py-32">
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="Our work"
            title="Systems running in the field today"
            intro="Swipe through apps and platforms we've built for railway divisions, clinics and workforce teams."
          />
          <Button to="/portfolio" variant="outline" arrow className="shrink-0">
            View all projects
          </Button>
        </Reveal>
        <Reveal delay={0.1} className="mt-14">
          <Carousel label="Projects" items={projects} renderItem={(p) => <CaseTile project={p} />} />
        </Reveal>
      </Container>
    </section>
  );
}

export default WorkSection;

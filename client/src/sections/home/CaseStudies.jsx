import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import CaseTile from "../../components/CaseTile";
import Button from "../../components/Button";
import { projects } from "../../data/site";

function CaseStudies() {
  const [lead, ...rest] = projects;
  return (
    <section className="bg-soft py-28 sm:py-36">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="Selected work"
            title="Running in the field today"
            intro="Apps and systems we've shipped for railway divisions, clinics and workforce teams."
          />
          <Button to="/portfolio" variant="outline" arrow className="shrink-0">
            View all work
          </Button>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <CaseTile project={lead} wide />
          </div>
          {rest.slice(0, 2).map((p) => (
            <CaseTile key={p.slug} project={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CaseStudies;

import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import SignalConsole from "./SignalConsole";
import { industries } from "../../data/site";

function ConnectedSystem() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-deep py-28 sm:py-36">
      <div aria-hidden="true" className="absolute right-0 top-1/2 size-[600px] -translate-y-1/2 translate-x-1/3 rounded-full bg-glow/10 blur-[140px]" />
      <Container className="relative grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            kicker="From sensor to screen"
            title="Field data, live on your dashboard"
            intro="Our devices, apps and cloud are designed together. A fingerprint at a gate, a gas reading in a bay or a passenger count in a coach reaches your team's screen in seconds."
          />
          <p className="mt-10 text-[14px] font-medium text-white">Sectors we work in</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {industries.map((name) => (
              <li key={name} className="rounded-full border border-white/10 bg-white/[.03] px-4 py-2 text-[14px] text-snow">
                {name}
              </li>
            ))}
          </ul>
        </div>
        <SignalConsole />
      </Container>
    </section>
  );
}

export default ConnectedSystem;

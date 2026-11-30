import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import SignalConsole from "./SignalConsole";
import { industries } from "../../data/site";

function LiveSystem() {
  return (
    <section className="py-28 sm:py-36">
      <Container className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            kicker="From sensor to screen"
            title="Field data, live on your dashboard"
            intro="Our devices, apps and cloud are designed together. A fingerprint at a gate, a gas reading in a bay or a passenger count in a coach reaches your team's screen in seconds."
          />
          <p className="mt-10 text-[14px] font-bold text-ink">Sectors we work in</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {industries.map((name) => (
              <li key={name} className="rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium text-ink shadow-[0_2px_6px_-2px_rgba(10,37,64,.12)]">
                {name}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[44px] bg-gradient-to-br from-brand/30 via-indigo/20 to-violet/30 blur-2xl" />
          <div className="relative">
            <SignalConsole />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default LiveSystem;

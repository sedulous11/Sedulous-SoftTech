import { LuLock, LuServer, LuBug, LuFileText, LuKeyRound, LuActivity } from "react-icons/lu";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import SecurityArt from "../../components/SecurityArt";
import { Stagger, StaggerItem } from "../../components/Reveal";

const items = [
  { icon: LuLock, title: "Data privacy & protection", tags: ["Encrypted data", "Role-based access", "Data stays in India on request"] },
  { icon: LuKeyRound, title: "Secure login", tags: ["OTP & 2-step login", "Biometric sign-in", "Session controls"] },
  { icon: LuServer, title: "Reliable hosting", tags: ["Cloud or on-premise", "Daily backups", "Uptime monitoring"] },
  { icon: LuBug, title: "Testing & quality", tags: ["Manual & automated tests", "Real-device testing", "Code reviews"] },
  { icon: LuFileText, title: "Documentation", tags: ["User manuals", "Admin guides", "Handover & training"] },
  { icon: LuActivity, title: "Monitoring & support", tags: ["Error alerts", "Performance tuning", "Planned updates"] },
];

/* Like appinventiv's "Building with compliance and risk in mind" list */
function QualitySecurity() {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            kicker="Security & quality"
            title="Built with security and reliability in mind"
            intro="Government and healthcare systems hold sensitive data. These practices are part of every project, not an add-on."
          />
          <SecurityArt className="mx-auto mt-10 hidden sm:block lg:mx-0" />
        </div>
        <Stagger as="ol" className="border-t border-line" gap={0.08}>
          {items.map(({ icon: Icon, title, tags }, i) => (
            <StaggerItem key={title} className="group grid gap-4 border-b border-line py-5 grid-cols-[48px_1fr] sm:py-7 sm:grid-cols-[60px_1fr] sm:items-start">
              <span className="grid size-12 place-items-center rounded-xl border border-line text-ink transition-all duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="flex items-baseline gap-3 text-[1.2rem] font-semibold text-ink">
                  <span className="text-[13px] font-semibold text-slate">0{i + 1}</span>
                  {title}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <li key={t} className="rounded-full border border-line bg-panel px-3.5 py-1.5 text-[13.5px] text-slate transition-colors group-hover:border-brand/40 group-hover:text-ink">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export default QualitySecurity;

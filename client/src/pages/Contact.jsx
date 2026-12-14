import { useEffect, useState } from "react";
import { LuClipboardList, LuMessagesSquare, LuCalendarCheck, LuMapPin, LuNavigation, LuClock } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";
import Container from "../components/Container";
import PageHeader, { GlassCard } from "../components/PageHeader";
import ProjectEnquiry from "../components/ProjectEnquiry";
import ContactInfo from "../components/ContactInfo";
import { ContactRoute, StepsThread, OfficePinArt } from "../components/art/LineArt";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { readOffice } from "../lib/officeHours";
import { whatsappUrl } from "../lib/whatsapp";
import { company } from "../data/site";
import Seo from "../components/Seo";

/* What happens after you write to us, taken from the page intro */
const steps = [
  { icon: LuClipboardList, title: "Share a few details", text: "Five short steps below: about you, the service, budget, the project and a final check." },
  { icon: LuMessagesSquare, title: "We reply in a day", text: "Questions, ideas and a rough estimate within one working day." },
  { icon: LuCalendarCheck, title: "Free consultation", text: "The first consultation is free." },
];

/* Header panel: live office time, open status and a WhatsApp shortcut */
function OfficeStatus() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const { time, ampm, open } = readOffice(now);
  return (
    <GlassCard>
      <p className="text-[13px] font-semibold text-white/55">Noida, India · India Standard Time</p>
      <p className="mt-2 font-display text-[2.6rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">
        {time}
        <span className="ml-2 text-[1rem] font-semibold tracking-normal text-white/60">{ampm}</span>
      </p>
      <p className="mt-4 flex items-center gap-2.5 text-[14px] text-white/80">
        <span className={`relative size-2.5 rounded-full ${open ? "bg-[#22c55e]" : "bg-[#f59e0b]"}`}>
          {open && <span className="absolute inset-0 animate-ping rounded-full bg-[#22c55e]/70" />}
        </span>
        {open ? "We're in the office now — expect a quick reply" : "Office closed now — we'll reply next working day"}
      </p>
      <p className="mt-2 flex items-center gap-2.5 text-[13.5px] text-white/60">
        <LuClock aria-hidden="true" className="size-3.5" /> {company.hours}
      </p>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-4 py-3 text-[15px] font-semibold text-[#06290f] transition-transform hover:-translate-y-0.5"
      >
        <SiWhatsapp aria-hidden="true" className="size-5" /> Chat with us instantly
      </a>
    </GlassCard>
  );
}

function Contact() {
  const { office } = company;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(office.mapQuery)}`;
  return (
    <>
      <Seo title={"Contact us"} description={"Contact Sedulous SoftTech, D-25 Sector 7 Noida. Call +91-120-4232495, email info@seduloussoftech.com or chat on WhatsApp for a free consultation."} image={"/photos/office.webp"} />
      <PageHeader image="/photos/office.webp"
        crumbs={[{ label: "Contact" }]}
        title="Let's talk about your project"
        intro="Share a few details and we'll come back within one working day with questions, ideas and a rough estimate. The first consultation is free."
        aside={<OfficeStatus />}
        asideOnPhone
      />

      {/* how it works */}
      <section className="relative pt-16 sm:pt-20">
        <Container>
          {/* a thread with a travelling pulse joins the three steps, one dot above each */}
          <StepsThread className="pointer-events-none -mb-1 hidden h-10 md:block" />
          <Stagger as="ol" className="relative grid grid-cols-3 gap-2.5 sm:gap-4" gap={0.12}>
            {steps.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title} className="card card-lift group relative flex flex-col items-center gap-3 rounded-[18px] p-3 text-center sm:p-5 md:flex-row md:items-start md:gap-4 md:text-left">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(145deg,#2a6ae6_0%,#0f47b8_100%)] text-white shadow-[0_12px_24px_-10px_rgba(22,88,216,.9)] transition-transform duration-500 group-hover:rotate-[-8deg]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block text-[13px] font-semibold leading-tight text-ink sm:text-[16px]">{title}</span>
                  <span className="mt-1 hidden text-[14px] leading-6 text-slate sm:block">{text}</span>
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* the five-step project enquiry */}
      <section id="enquiry" className="scroll-mt-24 py-14 sm:py-16">
        <Container>
          <Reveal>
            <ProjectEnquiry />
          </Reveal>
        </Container>
      </section>

      {/* every other way to reach us, side by side, under the phone → mail → chat drawing */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <Reveal className="grid items-end gap-6 md:grid-cols-[1fr_380px] md:gap-12">
            <div>
              <p className="text-[14px] font-semibold text-brand-deep">Call, write or chat</p>
              <p className="mt-2 max-w-md font-display text-[1.6rem] font-semibold leading-tight text-ink sm:text-[1.9rem]">Whichever way suits you, it reaches the same team.</p>
            </div>
            <ContactRoute className="hidden md:block" />
          </Reveal>
          <Reveal delay={0.1} className="mt-8 sm:mt-10">
            <ContactInfo />
          </Reveal>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[24px] ring-1 ring-line shadow-[0_30px_60px_-30px_rgba(21,21,21,.5)]">
              <iframe
                title={`Map: ${office.mapQuery}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&z=15&output=embed`}
                className="block h-[460px] w-full grayscale-[40%] sm:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="theme-dark pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:w-[340px]">
                <GlassCard solid className="pointer-events-auto p-5">
                  <OfficePinArt className="mb-3 max-w-[170px] text-white" />
                  <div className="flex items-start gap-3.5">
                    <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
                      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-xl bg-brand/50" />
                      <LuMapPin aria-hidden="true" className="relative size-5" />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-white/55">{office.label}</p>
                      <p className="mt-0.5 text-[15px] font-semibold leading-6">{office.lines.join(", ")}</p>
                    </div>
                  </div>
                  <a
                    href={directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-[14.5px] font-semibold text-brand hover:text-white transition-colors"
                  >
                    <LuNavigation aria-hidden="true" className="size-4" /> Get directions
                  </a>
                </GlassCard>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export default Contact;

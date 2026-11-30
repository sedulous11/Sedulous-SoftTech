import {
  LuShieldCheck, LuLayers, LuUsers, LuHeadset, LuTrainFront, LuLandmark, LuFactory, LuHeartPulse,
  LuWallet, LuShield, LuGraduationCap, LuCog, LuShoppingCart, LuPlane,
} from "react-icons/lu";
import { Stagger, StaggerItem } from "../../components/Reveal";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import { industries } from "../../data/site";

const industryIcons = [LuTrainFront, LuLandmark, LuFactory, LuHeartPulse, LuWallet, LuShield, LuGraduationCap, LuCog, LuShoppingCart, LuPlane];

const reasons = [
  { icon: LuShieldCheck, title: "Proven with government", text: "Delivered for Indian Railways divisions, the Income Tax Department and PSUs." },
  { icon: LuLayers, title: "End-to-end delivery", text: "Devices, apps, cloud and dashboards built by one accountable team." },
  { icon: LuUsers, title: "IIT-led engineers", text: "Senior engineers with Microsoft and IBM experience review every project." },
  { icon: LuHeadset, title: "Long-term support", text: "Monitoring, fixes and new features for as long as your system runs." },
];

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[44%] overflow-hidden lg:block">
        <img src="/photos/engineers.webp" alt="" loading="lazy" className="h-full w-full animate-kenburns object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/30 to-transparent" />
      </div>
      <Container className="relative">
        <div className="lg:max-w-[52%]">
          <SectionHeading
            dark
            kicker="Why Sedulous"
            title="Trusted where reliability matters most"
            intro="Railway operations, hospitals and public-sector units depend on our systems every day. Here's why they choose us."
          />
          <Stagger className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title} className="group flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <span>
                  <span className="block text-[17px] font-bold text-white">{title}</span>
                  <span className="mt-1.5 block text-[15px] leading-7 text-white/70">{text}</span>
                </span>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-12 text-[14px] font-bold text-white">Industries we serve</p>
          <Stagger className="mt-4 flex flex-wrap gap-2" gap={0.04}>
            {industries.map((n, i) => {
              const Icon = industryIcons[i % industryIcons.length];
              return (
                <StaggerItem key={n} className="group flex cursor-default items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[14px] font-medium text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white">
                  <Icon aria-hidden="true" className="size-4 text-brand transition-colors group-hover:text-white" />
                  {n}
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}

export default WhyUs;

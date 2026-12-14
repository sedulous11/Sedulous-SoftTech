import { LuCalendarCheck, LuRocket, LuBuilding2, LuCpu } from "react-icons/lu";
import Container from "../../components/Container";
import RollingCounter from "../../components/RollingCounter";
import Tilt from "../../components/Tilt";
import Sparkline from "../../components/art/Sparkline";
import DecodeText from "../../components/fx/DecodeText";
import { motion, useReducedMotion } from "framer-motion";
import { Stagger, StaggerItem } from "../../components/Reveal";

const items = [
  { icon: LuCalendarCheck, value: "10+", label: "Years", text: "building software, devices and AI for organisations that can't afford downtime." },
  { icon: LuRocket, value: "150+", label: "Projects", text: "delivered across web, mobile, IoT and data — many still running in the field." },
  { icon: LuBuilding2, value: "10+", label: "Industries", text: "from railways and government to healthcare, security services and e-commerce." },
  { icon: LuCpu, value: "2", label: "Products", text: "designed in-house: a biometric attendance terminal and a gas leak detector." },
];

function StatCards() {
  const reduce = useReducedMotion();
  return (
    <section className="pb-28">
      <Container>
        <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map(({ icon: Icon, value, label, text }, i) => (
            <StaggerItem key={label}>
              {/* each card floats gently, out of step with its neighbours */}
              <motion.div
                className="h-full"
                animate={reduce ? undefined : { y: [0, -12, 0] }}
                transition={{ duration: 4.2 + i * 0.5, delay: i * 0.6, repeat: Infinity, ease: "easeInOut" }}
              >
              <Tilt className="h-full">
                <div className="card group h-full overflow-hidden rounded-[18px] p-4 pb-12 sm:p-7 sm:pb-16">
                  <Sparkline i={i} />
                  <div aria-hidden="true" className="dots absolute -right-6 -top-6 size-32 opacity-60 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
                  <div className="flex items-center justify-between">
                    <DecodeText text={label} className="text-[13px] font-semibold text-brand-deep" />
                    <Icon aria-hidden="true" className="size-5 text-slate transition-colors duration-500 group-hover:text-brand-deep" />
                  </div>
                  <p className="mt-4 font-display text-[2.3rem] sm:mt-6 sm:text-[3.2rem] font-semibold leading-none tracking-[-0.04em] text-brand-deep [&_[data-suffix]]:text-brand-deep">
                    <RollingCounter value={value} />
                  </p>
                  <p className="mt-3 text-[13px] leading-5 text-slate sm:mt-5 sm:text-[15px] sm:leading-7">{text}</p>
                </div>
              </Tilt>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export default StatCards;

import {
  LuTrainFront, LuLandmark, LuFactory, LuHeartPulse, LuWallet, LuShield, LuGraduationCap, LuCog, LuShoppingCart, LuPlane, LuCloud, LuCpu,
} from "react-icons/lu";
import Container from "../../components/Container";
import { Stagger, StaggerItem } from "../../components/Reveal";
import { clients } from "../../data/site";

const icons = [LuTrainFront, LuLandmark, LuFactory, LuHeartPulse, LuWallet, LuShield, LuGraduationCap, LuCog, LuShoppingCart, LuPlane, LuCloud, LuCpu];

/* Image bento row — people, clients, product and industries — like appinventiv.com */
function Bento() {
  const tile = "group relative h-[340px] overflow-hidden rounded-[14px] border border-line";
  return (
    <section className="pb-28">
      <Container>
        <Stagger as="div" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StaggerItem as="div" className={`theme-dark ${tile}`}>
            <img src="/photos/team-group.webp" alt="The Sedulous team" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/85 to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-[1.15rem] font-semibold leading-snug text-ink">A team of engineers, designers and project leads in Noida</p>
          </StaggerItem>

          <StaggerItem as="div" className={`theme-dark ${tile} bg-[radial-gradient(90%_90%_at_30%_20%,#0d6f94_0%,#0a2a3f_45%,#050c18_100%)] p-6`}>
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/70">Our clients</p>
            <ul className="mt-5 grid grid-cols-3 gap-3">
              {clients.slice(0, 6).map((c) => (
                <li key={c.name} title={c.name} className="grid aspect-square place-items-center rounded-2xl bg-[#fff] p-2.5 transition-transform duration-500 hover:scale-110">
                  <img src={c.logo} alt={c.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem as="div" className={`theme-dark ${tile} grid place-items-center bg-[radial-gradient(60%_60%_at_50%_50%,rgba(18,176,230,.45)_0%,rgba(18,176,230,0)_70%)] bg-[#060a12]`}>
            <span aria-hidden="true" className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-ink/70 to-transparent" />
            <img src="/photos/device-biometric.webp" alt="Sedulous biometric attendance terminal" loading="lazy" className="relative w-[62%] drop-shadow-[0_30px_40px_rgba(0,0,0,.8)] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
          </StaggerItem>

          <StaggerItem as="div" className={`theme-dark ${tile} bg-[radial-gradient(80%_80%_at_70%_30%,rgba(18,176,230,.55)_0%,rgba(18,176,230,0)_70%)] bg-[#060a12] p-6`}>
            <ul className="grid grid-cols-4 gap-3">
              {icons.map((Icon, n) => (
                <li
                  key={n}
                  className="grid aspect-square place-items-center rounded-full bg-[#fff] text-[#0a1220] transition-transform duration-500 hover:scale-110"
                  style={{ transitionDelay: `${n * 25}ms` }}
                >
                  <Icon aria-hidden="true" className="size-5" />
                </li>
              ))}
            </ul>
            <p className="absolute bottom-6 left-6 text-[1.15rem] font-semibold text-ink">10+ industries served</p>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}

export default Bento;

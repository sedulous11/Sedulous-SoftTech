import Container from "../../components/Container";
import FillText from "../../components/FillText";
import { Reveal } from "../../components/Reveal";
import { clients } from "../../data/site";

/* Medium-sized logo tile with the client's name underneath */
function LogoItem({ c }) {
  return (
    <figure className="group flex w-[130px] flex-col items-center gap-2.5 sm:w-[160px]">
      <span className="grid h-[76px] w-full place-items-center rounded-2xl bg-[#fff] p-3 ring-1 ring-line transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_16px_30px_-14px_rgba(18,176,230,.6)] group-hover:ring-brand/50 sm:h-[88px]">
        <img src={c.logo} alt="" loading="lazy" className="h-12 w-full object-contain sm:h-14" />
      </span>
      <figcaption className="whitespace-nowrap text-center text-[13px] font-semibold text-slate transition-colors group-hover:text-ink">{c.name}</figcaption>
    </figure>
  );
}

/*
  Logos ride along the edge of a huge slowly turning circle, like a planet's
  horizon with a glowing rim. Items at the top travel right to left; hover pauses.
*/
const ring = [...clients, ...clients, ...clients, ...clients];

function LogoWall({ title = "Trusted by government departments, PSUs and growing businesses", className = "" }) {
  const step = 360 / ring.length;
  return (
    <section className={`overflow-hidden py-20 sm:py-28 lg:py-32 ${className}`}>
      <Container>
        <FillText
          text={title}
          className="mx-auto max-w-3xl text-center text-[2rem] font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[2.4rem]"
        />
      </Container>
      <Reveal delay={0.1} className="mt-10">
        <div
          role="region"
          aria-label="Our clients"
          className="logo-arc relative h-[280px] overflow-hidden [--R:620px] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] sm:h-[300px] sm:[--R:1250px]"
        >
          <div className="logo-arc-ring absolute left-1/2 top-[230px] size-[calc(var(--R)*2)] -translate-x-1/2 rounded-full border-t-2 border-brand/70 bg-[radial-gradient(48%_5%_at_50%_0%,rgba(18,176,230,.35),transparent)] shadow-[0_-12px_50px_-6px_rgba(18,176,230,.55)] sm:top-[250px]">
            {ring.map((c, i) => (
              <div
                key={i}
                aria-hidden={i >= clients.length}
                className="absolute left-1/2 top-1/2"
                style={{ transform: `translate(-50%,-50%) rotate(${i * step}deg) translateY(calc(var(--R) * -1 - 78px))` }}
              >
                <LogoItem c={c} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default LogoWall;

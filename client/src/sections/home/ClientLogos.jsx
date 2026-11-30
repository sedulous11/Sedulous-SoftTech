import { clients } from "../../data/site";

/* Endless scrolling strip of client logos; pauses on hover */
function ClientLogos({ title = "Trusted by public-sector and private organisations" }) {
  const row = [...clients, ...clients];
  return (
    <section className="border-b border-line bg-white py-14">
      <p className="text-center text-[15px] font-semibold text-slate">{title}</p>
      <div className="marquee-wrap relative mt-9 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="marquee flex w-max items-center gap-6">
          {row.map((c, i) => (
            <li
              key={`${c.name}-${i}`}
              aria-hidden={i >= clients.length}
              className="group flex items-center gap-3 rounded-2xl border border-line bg-white py-3 pl-3 pr-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_14px_30px_-16px_rgba(10,37,64,.35)]"
            >
              <img src={c.logo} alt="" loading="lazy" className="h-11 w-11 object-contain grayscale transition duration-300 group-hover:grayscale-0" />
              <span className="whitespace-nowrap text-[15px] font-semibold text-slate transition-colors group-hover:text-ink">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ClientLogos;

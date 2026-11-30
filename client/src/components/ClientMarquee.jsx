import { clients } from "../data/site";

/* Endless logo strip; pauses on hover */
function ClientMarquee({ title = "Trusted by public-sector and private organisations" }) {
  const row = [...clients, ...clients];
  return (
    <section className="border-y border-white/5 bg-deep py-12">
      <p className="text-center text-[15px] text-mist">{title}</p>
      <div className="group relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
          {row.map((c, i) => (
            <li
              key={`${c.name}-${i}`}
              aria-hidden={i >= clients.length}
              className="glass flex items-center gap-3 rounded-full py-2 pl-2 pr-6"
            >
              <span className="grid size-11 place-items-center rounded-full bg-white p-1.5">
                <img src={c.logo} alt="" className="max-h-full max-w-full object-contain" loading="lazy" />
              </span>
              <span className="whitespace-nowrap text-[15px] font-medium text-white">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ClientMarquee;

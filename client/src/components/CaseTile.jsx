import { Link } from "react-router-dom";
import { LuArrowUpRight } from "react-icons/lu";
import { Laptop, Phone } from "./Devices";

/* Case study card: real app screens in device frames on a soft cyan stage */
function CaseTile({ project, wide = false, link = true }) {
  const p = project;
  return (
    <article className={`card card-lift group overflow-hidden rounded-[18px] ${wide ? "lg:grid lg:grid-cols-[0.9fr_1.1fr]" : "flex h-full flex-col"}`}>
      <div className={`relative overflow-hidden bg-[linear-gradient(160deg,#e4f5fb_0%,#cfeaf5_100%)] ${wide ? "order-2 h-[320px] sm:h-[400px] lg:h-auto lg:min-h-[440px]" : "h-[300px] sm:h-[340px]"}`}>
        <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full border-[40px] border-ink/40" />
        <div className="absolute inset-0 flex items-end justify-center px-8">
          {p.web ? (
            <>
              <div className="absolute bottom-[-4%] right-[-3%] w-[88%] transition-transform duration-700 ease-out group-hover:-translate-y-3">
                <Laptop src={p.web} alt={`${p.title} web dashboard`} />
              </div>
              <div className="absolute bottom-[-10%] left-[5%] z-10 w-[22%] min-w-[90px] -rotate-6 transition-transform duration-700 ease-out group-hover:-translate-y-5">
                <Phone src={p.screens[0]} alt={`${p.title} mobile app`} />
              </div>
            </>
          ) : (
            p.screens.slice(0, 2).map((src, i) => (
              <div
                key={src}
                className={`w-[36%] max-w-[180px] transition-transform duration-700 ease-out ${
                  i === 0 ? "translate-y-[24%] -rotate-6 group-hover:translate-y-[16%]" : "-ml-4 mb-6 translate-y-[20%] rotate-6 group-hover:translate-y-[10%]"
                }`}
              >
                <Phone src={src} alt={`${p.title} screen ${i + 1}`} />
              </div>
            ))
          )}
        </div>
      </div>
      <div className={`flex flex-1 flex-col p-7 sm:p-9 ${wide ? "order-1 justify-center" : ""}`}>
        <span className="self-start rounded-full bg-brand-soft px-3.5 py-1.5 text-[13px] font-bold text-brand-deep">{p.category}</span>
        <h3 className="mt-5 text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em] sm:text-[1.9rem]">{p.title}</h3>
        <p className="mt-1.5 text-[15px] font-semibold text-brand-deep">{p.client}</p>
        <p className="mt-4 max-w-md text-[16px] leading-7">{p.text}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-[13px] font-medium text-ink">
              {t}
            </li>
          ))}
        </ul>
        {link && (
          <Link
            to={`/portfolio/${p.slug}`}
            className="group/cs mt-auto inline-flex items-center gap-2.5 self-start pt-7 text-[15px] font-semibold text-brand-deep transition-colors hover:text-ink"
          >
            Read case study
            <span className="grid size-9 place-items-center rounded-full border border-line transition-all duration-500 group-hover/cs:rotate-45 group-hover/cs:border-brand group-hover/cs:bg-brand group-hover/cs:text-white">
              <LuArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
        )}
      </div>
    </article>
  );
}

export default CaseTile;

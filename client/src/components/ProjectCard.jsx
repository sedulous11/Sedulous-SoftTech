import Spotlight from "./Spotlight";

function ProjectCard({ project, className = "" }) {
  const p = project;
  return (
    <Spotlight as="article" className={`group flex h-full flex-col overflow-hidden rounded-[28px] ${className}`}>
      <div className="relative flex h-[300px] items-end justify-center gap-4 overflow-hidden bg-gradient-to-b from-panel-2 to-panel px-6 pt-8 sm:h-[340px]">
        <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-40 w-3/4 -translate-x-1/2 translate-y-1/2 rounded-full bg-glow/30 blur-[60px] transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60" />
        <span className="glass absolute left-4 top-4 z-10 rounded-full px-3 py-1 text-[13px] font-medium text-white">{p.category}</span>
        {p.wide ? (
          <img
            src={p.images[0]}
            alt={`${p.title} screenshot`}
            loading="lazy"
            className="relative w-[96%] translate-y-8 rounded-t-xl shadow-[0_20px_50px_-10px_rgba(0,0,0,.8)] transition-transform duration-700 ease-out group-hover:translate-y-2"
          />
        ) : (
          p.images.slice(0, 2).map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${p.title} screen ${i + 1}`}
              loading="lazy"
              className={`relative w-[40%] max-w-[170px] translate-y-12 drop-shadow-[0_24px_30px_rgba(0,0,0,.7)] transition-transform duration-700 ease-out ${
                i === 1 ? "mb-8 group-hover:translate-y-2 group-hover:rotate-3" : "group-hover:translate-y-6 group-hover:-rotate-3"
              }`}
            />
          ))
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-xl font-semibold tracking-[-0.01em] sm:text-[1.35rem]">{p.title}</h3>
        <p className="mt-1.5 text-[14px] font-medium text-glow">{p.client}</p>
        <p className="mt-3 text-[15px] leading-7 text-mist">{p.text}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-5">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-[13px] text-snow">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Spotlight>
  );
}

export default ProjectCard;

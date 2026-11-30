import Tilt from "./Tilt";

/* a spotlight that follows the pointer inside the card */
const track = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/*
  The Industries card treatment as a reusable card: corner glow, pointer
  spotlight, slowly turning ring pattern, gradient icon tile and a bottom rule
  that draws in on hover. Accent defaults to the brand cyan.
*/
function SpotCard({ icon: Icon, title, text, hue = "#12b0e6", children, className = "" }) {
  return (
    <Tilt className="h-full" max={4}>
      <div
        onMouseMove={track}
        style={{ "--hue": hue }}
        className={`card group relative flex h-full flex-col overflow-hidden rounded-[20px] p-7 sm:p-8 ${className}`}
      >
        <span
          aria-hidden="true"
          className="absolute -right-12 -top-12 size-40 rounded-full opacity-20 blur-2xl transition-all duration-700 group-hover:scale-[2] group-hover:opacity-35"
          style={{ background: "var(--hue)" }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, var(--hue) 16%, transparent), transparent 70%)" }}
        />
        <svg aria-hidden="true" viewBox="0 0 120 120" className="absolute -right-8 -bottom-8 size-40 text-ink/[.07] transition-transform duration-[1.2s] group-hover:rotate-90" fill="none" stroke="currentColor">
          <circle cx="60" cy="60" r="20" />
          <circle cx="60" cy="60" r="36" strokeDasharray="3 5" />
          <circle cx="60" cy="60" r="52" />
        </svg>
        {/* corner bracket that grows on hover */}
        <span aria-hidden="true" className="pointer-events-none absolute right-4 top-4 size-5 border-r border-t transition-all duration-500 group-hover:size-8" style={{ borderColor: "color-mix(in srgb, var(--hue) 55%, transparent)" }} />
        {Icon && (
          <span
            className="relative grid size-14 shrink-0 place-items-center rounded-[16px] text-white transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-8deg]"
            style={{
              background: "linear-gradient(145deg, var(--hue), color-mix(in srgb, var(--hue) 55%, #000))",
              boxShadow: "0 14px 28px -12px var(--hue)",
            }}
          >
            <Icon aria-hidden="true" className="size-6" />
          </span>
        )}
        <h3 className="relative mt-6 text-[1.3rem] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
        {text && <p className="relative mt-2.5 text-[15.5px] leading-7 text-slate">{text}</p>}
        {children}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
          style={{ background: "var(--hue)" }}
        />
      </div>
    </Tilt>
  );
}

export default SpotCard;

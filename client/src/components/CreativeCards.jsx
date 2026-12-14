import { LuArrowUpRight, LuCheck } from "react-icons/lu";
import CardArt from "./art/CardArt";

/*
  A family of card designs so each section has its own character instead of
  one card everywhere. All share the chalk / navy / cobalt palette and ease
  in and out on hover.
*/

/* 1. Illustrated: a drawn scene on a dotted panel, then the words.
      (Service benefits, Who we are) */
export function IllustratedCard({ art, title, text }) {
  return (
    <div className="card group relative flex h-full flex-col overflow-hidden rounded-[24px] p-3 transition-transform duration-500 hover:-translate-y-1.5">
      <div className="dots relative overflow-hidden rounded-[18px] bg-night-2 px-4 pb-2 pt-5 text-ink/70 ring-1 ring-line">
        <span aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-brand/15 blur-2xl transition-transform duration-700 group-hover:scale-150" />
        <CardArt name={art} className="relative mx-auto h-[118px] w-full max-w-[230px] transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
        <h3 className="text-[1.2rem] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
        <p className="mt-2.5 text-[15px] leading-7 text-slate">{text}</p>
      </div>
    </div>
  );
}

/* 2. Ticket: a stub with the icon, a perforated tear line with notches, then the story.
      (About: achievements) */
export function TicketCard({ icon: Icon, title, text }) {
  return (
    <div className="group relative h-full drop-shadow-[0_18px_30px_rgba(9,20,40,.10)] transition-transform duration-500 hover:-translate-y-1.5 hover:rotate-[-0.6deg]">
      <div
        className="flex h-full flex-col overflow-hidden rounded-[20px] bg-panel ring-1 ring-line"
        style={{
          WebkitMask: "radial-gradient(circle 11px at 0 88px, transparent 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 11px at 100% 88px, transparent 98%, #000) right / 51% 100% no-repeat",
          mask: "radial-gradient(circle 11px at 0 88px, transparent 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 11px at 100% 88px, transparent 98%, #000) right / 51% 100% no-repeat",
        }}
      >
        <div className="relative flex h-[88px] items-center justify-between bg-[linear-gradient(120deg,var(--color-brand),var(--color-brand-2))] px-6 text-white">
          <span className="grid size-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110">
            <Icon aria-hidden="true" className="size-6" />
          </span>
          {/* a rubber-stamp ring that turns on hover */}
          <span aria-hidden="true" className="relative size-14">
            <svg viewBox="0 0 60 60" className="absolute inset-0 size-14 text-white/35 transition-transform duration-[1.4s] group-hover:rotate-[120deg]">
              <circle cx="30" cy="30" r="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 4" />
              <circle cx="30" cy="30" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <svg viewBox="0 0 60 60" className="absolute inset-0 size-14">
              <path d="M22 30l6 6 11-12" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <div aria-hidden="true" className="mx-5 border-t-2 border-dashed border-line" />
        <div className="flex flex-1 flex-col p-6 pt-5">
          <h3 className="text-[1.15rem] font-semibold leading-snug text-ink">{title}</h3>
          <p className="mt-2.5 text-[15px] leading-7 text-slate">{text}</p>
        </div>
      </div>
    </div>
  );
}

/* 3. Orbit: dark card whose border lights up with a turning cobalt beam on hover,
      icon circled by a dashed orbit with a moving dot. (About: core values) */
export function OrbitCard({ icon: Icon, title, text }) {
  return (
    <div className="group relative h-full overflow-hidden rounded-[22px] p-[2px]">
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_65%,var(--color-brand)_80%,#8db0f4_88%,transparent_96%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />
      <div className="relative flex h-full flex-col rounded-[20px] bg-panel p-7 ring-1 ring-line transition-[box-shadow] duration-500 group-hover:ring-transparent group-hover:shadow-[0_0_40px_-10px_rgba(22,88,216,.8)] sm:p-8">
        <span className="relative grid size-20 place-items-center">
          <span aria-hidden="true" className="absolute inset-0 animate-[spin_14s_linear_infinite] rounded-full border border-dashed border-brand-deep/45 group-hover:[animation-duration:4s]">
            <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-brand-deep shadow-[0_0_12px_2px_rgba(141,176,244,.7)]" />
          </span>
          <span className="grid size-12 place-items-center rounded-full bg-brand text-white shadow-[0_10px_30px_-6px_rgba(22,88,216,.9)] transition-transform duration-500 group-hover:scale-110">
            <Icon aria-hidden="true" className="size-5" />
          </span>
        </span>
        <h3 className="mt-6 text-[1.25rem] font-semibold text-ink">{title}</h3>
        <p className="mt-2.5 text-[15px] leading-7 text-slate">{text}</p>
      </div>
    </div>
  );
}

/* 4. Wipe: on hover cobalt rises from the bottom, the text turns white and an arrow appears.
      (Careers: why work with us) */
export function WipeCard({ icon: Icon, title, text }) {
  return (
    <div className="card group relative flex h-full flex-col overflow-hidden rounded-[22px] p-7 sm:p-8">
      <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-[linear-gradient(160deg,var(--color-brand),var(--color-brand-2))] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
      <span aria-hidden="true" className="absolute -bottom-16 -right-16 size-48 rounded-full border border-brand/20 transition-all duration-700 group-hover:scale-125 group-hover:border-white/25" />
      <span aria-hidden="true" className="absolute -bottom-6 -right-6 size-28 rounded-full border border-brand/20 transition-all duration-700 group-hover:scale-125 group-hover:border-white/25" />
      <div className="relative flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand-deep transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-white group-hover:text-brand">
          <Icon aria-hidden="true" className="size-6" />
        </span>
        <LuArrowUpRight aria-hidden="true" className="size-6 -translate-x-2 translate-y-2 text-white opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
      </div>
      <h3 className="relative mt-7 text-[1.25rem] font-semibold text-ink transition-colors duration-500 group-hover:text-white">{title}</h3>
      <p className="relative mt-2.5 text-[15px] leading-7 text-slate transition-colors duration-500 group-hover:text-white/85">{text}</p>
    </div>
  );
}

/* 5. Note: pinned notes, each tilted a little, that straighten and lift on hover.
      (Careers: how we work together) */
const tilts = ["-rotate-[1.6deg]", "rotate-[1.4deg]", "rotate-[1deg]", "-rotate-[1.2deg]"];
export function NoteCard({ icon: Icon, title, text, i = 0 }) {
  return (
    <div className={`group relative h-full pt-3 transition-transform duration-500 hover:-translate-y-1 hover:rotate-0 ${tilts[i % 4]}`}>
      {/* a strip of tape holding the note */}
      <span aria-hidden="true" className="absolute left-1/2 top-0 z-10 h-6 w-20 -translate-x-1/2 rotate-[-3deg] rounded-[3px] bg-brand/20 ring-1 ring-brand/15 backdrop-blur-sm" />
      <div className="relative h-full rounded-[6px] bg-panel p-6 pt-8 shadow-[0_2px_0_var(--color-line),0_22px_34px_-22px_rgba(9,20,40,.45)] ring-1 ring-line [background-image:repeating-linear-gradient(transparent_0_31px,color-mix(in_srgb,var(--color-brand)_10%,transparent)_31px_32px)] transition-shadow duration-500 group-hover:shadow-[0_2px_0_var(--color-line),0_30px_44px_-22px_rgba(9,20,40,.5)] sm:p-7 sm:pt-9">
        <div className="flex items-center gap-3">
          <Icon aria-hidden="true" className="size-5 text-brand-deep transition-transform duration-500 group-hover:scale-125" />
          <h3 className="text-[1.1rem] font-semibold text-ink">{title}</h3>
        </div>
        <p className="mt-3 text-[15px] leading-8 text-slate">{text}</p>
      </div>
    </div>
  );
}

/* 6. Blueprint: drawn on grid paper with measuring marks, an "included" tick and a
      line icon. (Careers: employee benefits, on navy) */
export function BlueprintCard({ icon: Icon, title, text }) {
  return (
    <div className="group relative h-full rounded-[18px] border border-dashed border-brand-deep/35 bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-[size:22px_22px] p-7 transition-all duration-500 hover:border-solid hover:border-brand-deep/70 hover:bg-[size:26px_26px] sm:p-8">
      <span aria-hidden="true" className="absolute inset-0 rounded-[18px] bg-[radial-gradient(120%_80%_at_0%_0%,transparent,var(--color-night-2)_70%)] opacity-80" />
      {/* measuring marks along the top */}
      <span aria-hidden="true" className="absolute inset-x-7 top-3 flex justify-between">
        {Array.from({ length: 9 }, (_, n) => (
          <span key={n} className={`w-px bg-brand-deep/45 ${n % 4 === 0 ? "h-2.5" : "h-1.5"}`} />
        ))}
      </span>
      <div className="relative flex items-center justify-between">
        <span className="grid size-14 place-items-center rounded-xl border border-brand-deep/50 text-brand-deep transition-all duration-500 group-hover:border-brand-deep group-hover:bg-brand-deep/10">
          <Icon aria-hidden="true" className="size-6" strokeWidth={1.5} />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-deep/15 px-2.5 py-1 text-[11.5px] font-semibold text-brand-deep">
          <LuCheck aria-hidden="true" className="size-3.5" /> Included
        </span>
      </div>
      <h3 className="relative mt-6 text-[1.2rem] font-semibold text-ink">{title}</h3>
      <p className="relative mt-2.5 text-[15px] leading-7 text-slate">{text}</p>
    </div>
  );
}

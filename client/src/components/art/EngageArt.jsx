/*
  Small drawings for the engagement-model cards. They idle quietly and react
  when the card (a .group) is hovered.
*/
const t = "transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] [transform-box:fill-box]";

function Fixed() {
  return (
    <>
      <rect x="10" y="8" width="54" height="66" rx="7" className="fill-panel stroke-brand" strokeWidth="2" />
      <path d="M20 24 h34 M20 34 h26 M20 44 h30" className="stroke-line" strokeWidth="3" />
      <path
        d="M20 59 l6 6 l12 -12"
        className="stroke-brand transition-[stroke-dashoffset] duration-700 [stroke-dasharray:30] [stroke-dashoffset:30] group-hover:[stroke-dashoffset:0]"
        strokeWidth="3"
      />
      <g className={`${t} origin-left group-hover:-rotate-12 transition-transform duration-500`}>
        <path d="M66 26 h26 l12 14 l-12 14 h-26 z" className="fill-brand-soft stroke-brand" strokeWidth="2" />
        <circle cx="73" cy="40" r="3" className="stroke-brand" strokeWidth="2" />
        <text x="88" y="45" textAnchor="middle" className="fill-brand-deep font-sans text-[14px] font-bold" stroke="none">
          ₹
        </text>
      </g>
    </>
  );
}

function Team() {
  return (
    <>
      <path d="M33 34 Q 55 14 77 34" className="stroke-brand/50" strokeWidth="1.5" strokeDasharray="3 4" />
      <g className={`${t} group-hover:-translate-x-1.5 group-hover:translate-y-1 transition-transform duration-500`}>
        <circle cx="30" cy="38" r="9" className="fill-panel stroke-brand" strokeWidth="2" />
        <path d="M15 72 a15 15 0 0 1 30 0" className="stroke-brand" strokeWidth="2" />
      </g>
      <g className={`${t} group-hover:-translate-y-2 transition-transform duration-500`}>
        <circle cx="55" cy="30" r="11" className="fill-brand-soft stroke-brand" strokeWidth="2.2" />
        <path d="M36 72 a19 19 0 0 1 38 0" className="fill-brand-soft stroke-brand" strokeWidth="2.2" />
      </g>
      <g className={`${t} group-hover:translate-x-1.5 group-hover:translate-y-1 transition-transform duration-500`}>
        <circle cx="80" cy="38" r="9" className="fill-panel stroke-brand" strokeWidth="2" />
        <path d="M65 72 a15 15 0 0 1 30 0" className="stroke-brand" strokeWidth="2" />
      </g>
    </>
  );
}

function Time() {
  return (
    <>
      <circle cx="38" cy="40" r="28" className="fill-panel stroke-brand" strokeWidth="2" />
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d="M38 16 v5" transform={`rotate(${a} 38 40)`} className="stroke-ink/40" strokeWidth="2" />
      ))}
      <path d="M38 40 v-14" className="origin-[38px_40px] stroke-ink/70 transition-transform duration-700 [transform-box:view-box] group-hover:rotate-[60deg]" strokeWidth="2.5" />
      <path d="M38 40 h16" className="origin-[38px_40px] animate-[spin_10s_linear_infinite] stroke-brand [transform-box:view-box]" strokeWidth="2.5" />
      <circle cx="38" cy="40" r="3" className="fill-brand" />
      {[62, 53].map((y) => (
        <ellipse key={y} cx="88" cy={y} rx="14" ry="5" className="fill-brand-soft stroke-brand" strokeWidth="2" />
      ))}
      <g className={`${t} group-hover:-translate-y-2 transition-transform duration-500`}>
        <ellipse cx="88" cy="44" rx="14" ry="5" className="fill-brand-soft stroke-brand" strokeWidth="2" />
      </g>
    </>
  );
}

const kinds = { fixed: Fixed, team: Team, time: Time };

function EngageArt({ kind, className = "" }) {
  const Art = kinds[kind];
  return (
    <svg viewBox="0 0 110 80" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" className={`overflow-visible ${className}`}>
      <Art />
    </svg>
  );
}

export default EngageArt;

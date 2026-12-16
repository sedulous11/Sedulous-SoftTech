/*
  Realistic device frames used by the home "Innovation" showcase.
  AndroidPhone: graphite metal frame, side buttons, punch-hole camera, glass glare.
  Notebook: dark lid with thin bezel and an aluminium base with a finger notch.
*/

export function AndroidPhone({ src, alt, className = "" }) {
  return (
    <div
      className={`relative rounded-[13%/7.5%] bg-[linear-gradient(150deg,#3a3f48_0%,#15181d_22%,#0b0d10_60%,#272b32_100%)] p-[3.6%] shadow-[inset_0_0_0_1.2px_#59606b,inset_0_0_0_2.6px_#08090b,0_50px_70px_-36px_rgba(9,20,40,.6),0_22px_34px_-22px_rgba(9,20,40,.45)] ${className}`}
    >
      <span aria-hidden="true" className="absolute -right-[3px] top-[22%] h-[14%] w-[3px] rounded-r bg-gradient-to-b from-[#4a4f58] to-[#2a2e35]" />
      <span aria-hidden="true" className="absolute -right-[3px] top-[40%] h-[7%] w-[3px] rounded-r bg-gradient-to-b from-[#4a4f58] to-[#2a2e35]" />
      <div className="relative aspect-[223/369] overflow-hidden rounded-[11%/6.6%] bg-black">
        <img src={src} alt={alt} loading="lazy" draggable="false" className="absolute inset-0 h-full w-full object-cover object-top" />
        <span aria-hidden="true" className="absolute left-1/2 top-[1.8%] aspect-square w-[5%] -translate-x-1/2 rounded-full bg-[#050608] shadow-[inset_0_0_0_2px_#1d2229]" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.16),rgba(255,255,255,0)_38%)]" />
      </div>
    </div>
  );
}

export function Notebook({ src, alt, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="rounded-t-[18px] rounded-b-[4px] bg-[linear-gradient(150deg,#3a3f48,#111418_40%,#262a31)] p-[2.2%] pb-[2.8%] shadow-[inset_0_0_0_1.2px_#59606b,0_40px_60px_-36px_rgba(9,20,40,.55)]">
        <span aria-hidden="true" className="absolute left-1/2 top-[1.1%] size-[5px] -translate-x-1/2 rounded-full bg-[#050608] shadow-[inset_0_0_0_1px_#2a2f37]" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-white">
          <img src={src} alt={alt} loading="lazy" draggable="false" className="h-full w-full object-cover object-left-top" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,.22)_0%,rgba(255,255,255,0)_34%)]" />
        </div>
      </div>
      <div aria-hidden="true" className="relative -mx-[8%] h-[14px] rounded-b-[16px] bg-gradient-to-b from-[#d8dbe0] to-[#a9adb4] sm:h-[16px]">
        <span className="absolute left-1/2 top-0 h-[40%] w-[18%] -translate-x-1/2 rounded-b-lg bg-[#8d9198]" />
      </div>
    </div>
  );
}

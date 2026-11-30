/*
  Glossy device frames for real app screenshots.
  Phone: black titanium-style frame with dynamic island.
  Laptop: thin bezel display on an aluminium base.
*/

export function Phone({ src, alt, className = "", style }) {
  return (
    <div
      className={`relative aspect-[9/19] rounded-[2.6rem] bg-gradient-to-b from-[#2b3a4f] via-[#0d1724] to-[#2b3a4f] p-[3.2%] shadow-[0_50px_80px_-30px_rgba(10,37,64,.6),0_20px_30px_-20px_rgba(10,37,64,.5),inset_0_0_0_1.5px_rgba(255,255,255,.18)] ${className}`}
      style={style}
    >
      {/* side buttons */}
      <span aria-hidden="true" className="absolute -left-[3px] top-[22%] h-[7%] w-[3px] rounded-l bg-[#1c2938]" />
      <span aria-hidden="true" className="absolute -right-[3px] top-[28%] h-[11%] w-[3px] rounded-r bg-[#1c2938]" />
      <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-black">
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover object-top" />
        {/* dynamic island */}
        <span aria-hidden="true" className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        {/* glass reflection */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.28)_0%,rgba(255,255,255,.06)_28%,transparent_42%)]" />
      </div>
    </div>
  );
}

export function Laptop({ src, alt, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative rounded-t-[14px] bg-gradient-to-b from-[#2b3a4f] to-[#0d1724] p-[1.6%] pb-[2.4%] shadow-[0_40px_80px_-30px_rgba(10,37,64,.55),inset_0_0_0_1px_rgba(255,255,255,.14)]">
        <span aria-hidden="true" className="absolute left-1/2 top-[0.6%] size-1 -translate-x-1/2 rounded-full bg-[#3a4b60]" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-panel">
          <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover object-left-top" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,.35)_0%,rgba(255,255,255,.05)_30%,transparent_45%)]" />
        </div>
      </div>
      {/* base */}
      <div aria-hidden="true" className="relative -mx-[7%] h-[14px] rounded-b-[14px] bg-gradient-to-b from-[#e9eef4] via-[#c8d2dd] to-[#9eabba] shadow-[0_24px_30px_-12px_rgba(10,37,64,.45)] sm:h-[18px]">
        <span className="absolute left-1/2 top-0 h-[40%] w-[16%] -translate-x-1/2 rounded-b-lg bg-[#aab6c4]" />
      </div>
    </div>
  );
}

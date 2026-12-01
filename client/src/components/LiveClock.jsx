import { useEffect, useState } from "react";
import { readOffice as read } from "../lib/officeHours";

/*
  Big ticking clock in India time for the footer, with an "open now" dot based
  on office hours (Mon–Fri, 10 AM – 6 PM IST).
*/
function LiveClock({ compact = false }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const { time, ampm, open } = read(now);
  if (compact)
    return (
      <p className="inline-flex items-center gap-2.5 rounded-full bg-white/[.06] px-3.5 py-1.5 text-[13px] text-white/70 ring-1 ring-white/10">
        <span className={`relative size-2 rounded-full ${open ? "bg-[#22c55e]" : "bg-[#f59e0b]"}`}>
          {open && <span className="absolute inset-0 animate-ping rounded-full bg-[#22c55e]/70" />}
        </span>
        <span>
          Noida <span className="font-semibold tabular-nums text-white">{time} {ampm}</span> · {open ? "Office open" : "Office closed"}
        </span>
      </p>
    );
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[13px] font-semibold text-white/55">Noida, India · India Standard Time</p>
        <p className="mt-1 font-display text-[2.6rem] font-semibold leading-none tracking-[-0.04em] text-white tabular-nums sm:text-[4rem]" aria-label={`Current time in Noida: ${time} ${ampm}`}>
          {time}
          <span className="ml-2 text-[1rem] font-semibold tracking-normal text-white/60 sm:text-[1.2rem]">{ampm}</span>
        </p>
      </div>
      <p className="flex items-center gap-2.5 text-[14px] text-white/75">
        <span className={`relative grid size-2.5 place-items-center rounded-full ${open ? "bg-[#22c55e]" : "bg-[#f59e0b]"}`}>
          {open && <span className="absolute inset-0 animate-ping rounded-full bg-[#22c55e]/70" />}
        </span>
        {open ? "We're in the office now — expect a quick reply" : "Office closed now — we'll reply next working day"}
      </p>
    </div>
  );
}

export default LiveClock;

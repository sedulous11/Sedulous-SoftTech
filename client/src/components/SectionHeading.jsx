import FillText from "./FillText";
import { Reveal } from "./Reveal";
import DecodeText from "./fx/DecodeText";

function SectionHeading({ kicker, title, intro, className = "" }) {
  /* every section heading sits on the left, like "Our services" */
  const center = false;
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""} ${className}`}>
      {kicker && (
        <Reveal>
          <p className={`flex items-center gap-2.5 text-[14px] font-semibold text-brand-deep ${center ? "justify-center" : ""}`}>
            <span aria-hidden="true" className="size-2 rotate-45 rounded-[2px] grad-bar" />
            <DecodeText text={kicker} />
          </p>
        </Reveal>
      )}
      <FillText
        text={title}
        className={`mt-4 text-[1.9rem] font-semibold leading-[1.18] tracking-[-0.025em] text-ink sm:text-[2.5rem] ${center ? "text-center" : ""}`}
      />
      {intro && (
        <Reveal delay={0.1}>
          <p className={`mt-5 text-lg leading-8 text-slate ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

export default SectionHeading;

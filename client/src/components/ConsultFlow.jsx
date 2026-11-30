import { motion, useReducedMotion } from "framer-motion";
import { LuSend, LuUserCog, LuPhoneCall } from "react-icons/lu";

const ROUTE = "M70 70 C 160 6, 240 134, 330 70 S 500 6, 590 70";

const steps = [
  { icon: LuSend, title: "You send details", note: "Takes 2 minutes" },
  { icon: LuUserCog, title: "An engineer reviews", note: "Not a sales bot" },
  { icon: LuPhoneCall, title: "We reply", note: "Within 1 working day" },
];

/*
  Line art under the consultation form: a paper plane flies along a dashed route
  through the three steps of what happens after someone sends the form.
*/
function ConsultFlow({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`card relative overflow-hidden rounded-[18px] px-4 pb-6 pt-4 sm:px-6 ${className}`}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="text-[13px] font-semibold text-brand-deep">What happens next</p>

      <div className="relative mt-2">
        <svg viewBox="0 0 660 140" className="h-auto w-full overflow-visible" fill="none" aria-hidden="true">
          {/* faint full route + animated drawn route */}
          <path d={ROUTE} className="stroke-line" strokeWidth="2" />
          <motion.path
            d={ROUTE}
            className="stroke-brand"
            strokeWidth="2.2"
            strokeDasharray="6 8"
            strokeLinecap="round"
            initial={{ opacity: reduce ? 1 : 0 }}
            whileInView={{ opacity: 1 }}
            animate={reduce ? undefined : { strokeDashoffset: [0, -28] }}
            viewport={{ once: true }}
            transition={{ opacity: { duration: 0.8 }, strokeDashoffset: { duration: 1.4, repeat: Infinity, ease: "linear" } }}
          />
          {/* stop rings */}
          {[70, 330, 590].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="70" r="30" className="fill-panel stroke-brand" strokeWidth="2" />
              {!reduce && (
                <circle cx={x} cy="70" r="30" className="stroke-brand" strokeWidth="1.5" fill="none">
                  <animate attributeName="r" values="30;44" dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values=".6;0" dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
                </circle>
              )}
            </g>
          ))}
          {/* paper plane travelling along the route */}
          <g>
            <path d="M-11 -9 L13 0 L-11 9 L-6 0 Z" className="fill-brand stroke-brand" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M-6 0 L13 0" className="stroke-panel" strokeWidth="1.2" />
            {reduce ? (
              <animateMotion dur="0.01s" fill="freeze" keyPoints="0.5;0.5" keyTimes="0;1" path={ROUTE} rotate="auto" />
            ) : (
              <animateMotion dur="5s" repeatCount="indefinite" path={ROUTE} rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1" />
            )}
          </g>
        </svg>

        {/* icons sit exactly on the stop rings */}
        {steps.map(({ icon: Icon }, i) => (
          <span
            key={i}
            className="absolute top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center text-brand-deep"
            style={{ left: `${((70 + i * 260) / 660) * 100}%` }}
          >
            <Icon aria-hidden="true" className="size-[clamp(14px,3vw,22px)]" />
          </span>
        ))}
      </div>

      <ol className="mt-1 grid grid-cols-3 gap-2 text-center">
        {steps.map(({ title, note }) => (
          <li key={title}>
            <p className="text-[13.5px] font-semibold leading-tight text-ink sm:text-[14.5px]">{title}</p>
            <p className="mt-0.5 text-[12px] text-slate sm:text-[13px]">{note}</p>
          </li>
        ))}
      </ol>
    </motion.div>
  );
}

export default ConsultFlow;

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/*
  Small line illustrations for cards, in the same hand as the homepage art:
  thin ink strokes with cobalt accents that draw themselves in when the card
  scrolls into view. Each one is keyed by the card's icon name.
*/

const ink = "currentColor";
const blue = "var(--color-brand)";
const soft = "var(--color-brand-soft)";

const arts = {
  /* Less manual work: a stack of paper turns into one tidy screen with a tick */
  file: [
    { d: "M22 30h44v62H22z", s: ink },
    { d: "M30 22h44v62", s: ink, o: 0.45 },
    { d: "M32 46h24M32 56h24M32 66h16", s: ink, o: 0.6 },
    { d: "M84 60h22", s: blue, dash: true },
    { d: "M112 30h66v46h-66z", s: ink, fill: soft },
    { d: "M136 76v10M126 86h30", s: ink },
    { d: "M132 52l9 9 17-18", s: blue, w: 3 },
  ],
  /* Decisions on live data: bars rising with a pulse line above them */
  activity: [
    { d: "M20 96h160", s: ink, o: 0.5 },
    { d: "M36 96V70M62 96V56M88 96V64M114 96V44M140 96V50M166 96V30", s: ink, w: 10, o: 0.18 },
    { d: "M20 52h26l10-22 14 40 12-26h22l10-14 12 20h54", s: blue, w: 2.6 },
    { d: "M168 50m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0", s: blue, fill: blue },
  ],
  /* Lower running costs: a falling line and a coin */
  wallet: [
    { d: "M20 30c30 4 46 30 70 38s48 6 70 22", s: blue, w: 2.6 },
    { d: "M150 84l12 7-4-13", s: blue, w: 2.6 },
    { d: "M40 92h120", s: ink, o: 0.4, dash: true },
    { d: "M56 40m-16 0a16 16 0 1 0 32 0a16 16 0 1 0-32 0", s: ink, fill: soft },
    { d: "M56 32v16M51 36h7a3 3 0 0 1 0 6h-6a3 3 0 0 0 0 6h8", s: ink },
  ],
  /* Grows with you: one node becomes a small network */
  trending: [
    { d: "M40 80L80 52M80 52l42 16M80 52l24-30M122 68l40-28M122 68l30 26", s: ink, o: 0.55 },
    { d: "M40 80m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0", s: blue, fill: blue },
    { d: "M80 52m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0", s: ink, fill: soft },
    { d: "M104 22m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0", s: ink, fill: soft },
    { d: "M122 68m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0", s: ink, fill: soft },
    { d: "M162 40m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0", s: blue, dash: true },
    { d: "M152 94m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0", s: blue, dash: true },
  ],
  /* An IIT-led team: three people around a shared screen */
  people: [
    { d: "M70 26h60v40H70z", s: ink, fill: soft },
    { d: "M80 38h22M80 48h36", s: blue, w: 2.4 },
    { d: "M100 66v8", s: ink },
    { d: "M46 70m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M30 100c2-12 9-18 16-18s14 6 16 18", s: ink },
    { d: "M100 86m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M84 116c2-12 9-18 16-18s14 6 16 18", s: blue },
    { d: "M154 70m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M138 100c2-12 9-18 16-18s14 6 16 18", s: ink },
  ],
  /* Hardware and software: a chip wired up to a cloud */
  chip: [
    { d: "M36 44h44v44H36z", s: ink, fill: soft },
    { d: "M48 56h20v20H48z", s: blue },
    { d: "M44 44v-8M58 44v-8M72 44v-8M44 96v-8M58 96v-8M72 96v-8M36 52h-8M36 66h-8M36 80h-8", s: ink },
    { d: "M80 66h30c10 0 10-24 22-24", s: blue, dash: true },
    { d: "M136 50a14 14 0 0 1 27-5 11 11 0 0 1 3 22h-32a9 9 0 0 1 2-17z", s: ink, fill: soft },
  ],
  /* A partner to the public sector: a pillared building */
  building: [
    { d: "M40 44l60-24 60 24z", s: ink, fill: soft },
    { d: "M48 44h104", s: ink },
    { d: "M58 52v40M80 52v40M120 52v40M142 52v40", s: ink },
    { d: "M100 52v40", s: blue, w: 3 },
    { d: "M36 96h128M30 104h140", s: ink },
    { d: "M100 32m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0", s: blue, fill: blue },
  ],
  /* ---- Contact: one drawing per enquiry step ---- */
  /* About you: an ID card with a speech bubble */
  profile: [
    { d: "M34 30h92v64H34z", s: ink, fill: soft },
    { d: "M62 56m-12 0a12 12 0 1 0 24 0a12 12 0 1 0-24 0M44 86c3-10 10-14 18-14s15 4 18 14", s: blue },
    { d: "M90 50h26M90 62h20M90 74h24", s: ink, o: 0.6 },
    { d: "M136 26h38a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6h-22l-10 10v-10h-6a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6z", s: blue, fill: soft },
    { d: "M144 40h22M144 48h14", s: blue },
  ],
  /* Service: four building blocks clicking together */
  services: [
    { d: "M40 30h40v34H40z", s: ink, fill: soft },
    { d: "M90 30h40v34H90z", s: blue },
    { d: "M40 72h40v34H40z", s: ink, fill: soft },
    { d: "M90 72h40v34H90z", s: ink, fill: soft },
    { d: "M60 47m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M106 47l4 4 8-8M54 89h12M110 82v14M103 89h14", s: ink },
    { d: "M140 64h22c8 0 8-18 18-18", s: blue, dash: true },
    { d: "M170 46l10 0-4-7", s: blue },
  ],
  /* Budget and timeline: coins next to a calendar */
  budget: [
    { d: "M36 92h44M36 84h44M36 76h44", s: ink, o: 0.5 },
    { d: "M58 60m-22 0a22 8 0 1 0 44 0a22 8 0 1 0-44 0M36 60v16M80 60v16", s: ink, fill: soft },
    { d: "M58 56v8", s: blue, w: 2.6 },
    { d: "M108 30h66v64h-66zM108 46h66", s: ink, fill: soft },
    { d: "M124 24v12M158 24v12", s: ink },
    { d: "M120 58h10M136 58h10M152 58h10M120 72h10M136 72h10", s: ink, o: 0.5 },
    { d: "M152 70l6 6 10-11", s: blue, w: 2.6 },
  ],
  /* Project details: a document with a pencil and a paper clip */
  brief: [
    { d: "M50 20h62l20 20v68H50z", s: ink, fill: soft },
    { d: "M112 20v20h20", s: ink },
    { d: "M64 52h52M64 64h52M64 76h36", s: ink, o: 0.6 },
    { d: "M150 40l16 16-48 48-20 4 4-20z", s: blue },
    { d: "M144 46l16 16", s: blue },
    { d: "M38 30v44a10 10 0 0 0 20 0V36", s: ink, o: 0.7 },
  ],
  /* Review: a checklist with a magnifying glass */
  review: [
    { d: "M46 22h70v86H46z", s: ink, fill: soft },
    { d: "M58 42l5 5 9-10M58 64l5 5 9-10M58 86l5 5 9-10", s: blue, w: 2.4 },
    { d: "M80 42h24M80 64h24M80 86h18", s: ink, o: 0.6 },
    { d: "M144 62m-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0", s: ink, fill: soft },
    { d: "M158 76l18 18", s: blue, w: 4 },
  ],
  /* Sent: a paper plane leaving a looping trail */
  sent: [
    { d: "M20 96c26 0 30-30 54-30s18 24 40 12", s: blue, dash: true },
    { d: "M118 72l64-40-22 66-14-20z", s: ink, fill: soft },
    { d: "M146 78l36-46", s: ink },
    { d: "M146 78v18l10-12", s: blue },
  ],
};

function CardArt({ name, className = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const paths = arts[name];
  if (!paths) return null;
  return (
    <svg ref={ref} viewBox="0 0 200 120" fill="none" aria-hidden="true" className={className}>
      {paths.map((p, i) => (
        <motion.path
          key={i}
          d={p.d}
          stroke={p.s}
          strokeWidth={p.w ?? 1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={p.dash ? "5 6" : undefined}
          fill={p.fill ?? "none"}
          strokeOpacity={p.o ?? 1}
          /* dashed lines fade in (drawing would overwrite the dashes); the rest draw themselves */
          initial={reduce ? false : p.dash ? { opacity: 0 } : { pathLength: 0, fillOpacity: 0 }}
          animate={seen || reduce ? (p.dash ? { opacity: 1 } : { pathLength: 1, fillOpacity: p.fill ? 1 : 0 }) : undefined}
          transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}

export default CardArt;

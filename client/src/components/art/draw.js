/* Shared motion variants for the line-art illustrations */
export const draw = (delay = 0, duration = 1.2) => ({
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration, delay, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2, delay } },
  },
});

/* for dashed lines, where drawing in would hide the dashes */
export const fade = (delay = 0) => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, delay } },
});

export const pop = (delay = 0) => ({
  hidden: { scale: 0, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { delay, type: "spring", stiffness: 260, damping: 18 } },
});

/* scale/rotate an SVG element around its own centre */
export const box = { transformBox: "fill-box", transformOrigin: "center" };

export const viewProps = (reduce) => ({
  initial: reduce ? "show" : "hidden",
  whileInView: "show",
  viewport: { once: true, margin: "-40px" },
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
});

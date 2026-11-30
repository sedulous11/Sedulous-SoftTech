import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";

/*
  Sedulous buttons: squared-off corners with the arrow in its own small box,
  which slides on hover. Main call-to-action buttons pass `magnetic`: they lean
  gently towards the cursor and spring back when it leaves.
*/
const styles = {
  primary: "bg-brand text-white hover:bg-brand-2",
  light: "bg-ink text-night hover:opacity-90",
  dark: "bg-ink text-night hover:opacity-90",
  outline: "border border-ink/20 text-ink hover:border-brand hover:text-brand-deep",
  "on-photo": "border border-white/35 text-white hover:border-white hover:bg-white/10",
};

const arrowBox = {
  primary: "bg-white/20",
  light: "bg-night/15",
  dark: "bg-night/15",
  outline: "bg-ink/[.07] group-hover:bg-brand group-hover:text-white",
  "on-photo": "bg-white/15",
};

const MotionLink = motion.create(Link);
/* only mouse/trackpad users get the magnetic pull, not touch screens */
const finePointer = typeof window !== "undefined" && !!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
const spring = { stiffness: 220, damping: 15, mass: 0.4 };

function useMagnet(enabled) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  const tx = useSpring(useMotionValue(0), spring);
  const ty = useSpring(useMotionValue(0), spring);
  if (!enabled || reduce || !finePointer) return { props: {}, inner: undefined };
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const clamp = (v, m) => Math.max(-m, Math.min(m, v));
    x.set(clamp(dx * 0.2, 10));
    y.set(clamp(dy * 0.3, 7));
    tx.set(clamp(dx * 0.08, 4));
    ty.set(clamp(dy * 0.1, 3));
  };
  const leave = () => {
    x.set(0);
    y.set(0);
    tx.set(0);
    ty.set(0);
  };
  return { props: { style: { x, y }, onPointerMove: move, onPointerLeave: leave }, inner: { x: tx, y: ty } };
}

function Button({ to, href, variant = "primary", arrow = false, magnetic = false, shine = false, className = "", children, ...rest }) {
  const { props: magnet, inner } = useMagnet(magnetic);
  const cls = `group inline-flex shrink-0 items-center whitespace-nowrap justify-center gap-3 rounded-xl py-2.5 text-[15px] font-semibold transition-[background-color,border-color,color,opacity,scale] duration-300 active:scale-[.98] ${
    arrow ? "pl-5 pr-2.5" : "px-5 py-3"
  } ${styles[variant]} ${shine ? "btn-shine" : ""} ${className}`;
  const content = (
    <motion.span style={inner} className="inline-flex items-center gap-3">
      <span className="inline-flex items-center gap-2 py-0.5">{children}</span>
      {arrow && (
        <span className={`grid size-8 place-items-center overflow-hidden rounded-lg transition-colors ${arrowBox[variant]}`}>
          <LuArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      )}
    </motion.span>
  );
  if (to)
    return (
      <MotionLink to={to} className={cls} {...magnet} {...rest}>
        {content}
      </MotionLink>
    );
  if (href)
    return (
      <motion.a href={href} className={cls} {...magnet} {...rest}>
        {content}
      </motion.a>
    );
  return (
    <motion.button className={cls} {...magnet} {...rest}>
      {content}
    </motion.button>
  );
}

export default Button;

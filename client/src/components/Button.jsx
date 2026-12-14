import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";

/*
  Sedulous buttons: squared-off corners with the arrow in its own small box,
  which slides on hover.
*/
const styles = {
  primary: "btn-grad text-white",
  light: "bg-ink text-night hover:opacity-90",
  accent: "btn-grad text-white",
  dark: "bg-ink text-night hover:opacity-90",
  outline: "border border-ink/20 text-ink hover:border-brand hover:text-brand-deep",
  "on-photo": "border border-white/35 text-white hover:border-white hover:bg-white/10",
};

const arrowBox = {
  primary: "bg-white/20",
  light: "bg-night/15",
  accent: "bg-white/20",
  dark: "bg-night/15",
  outline: "bg-ink/[.07] group-hover:bg-brand group-hover:text-white",
  "on-photo": "bg-white/15",
};

const MotionLink = motion.create(Link);
function Button({ to, href, variant = "primary", arrow = false, shine = false, className = "", children, ...rest }) {
  const cls = `group inline-flex shrink-0 items-center whitespace-nowrap justify-center gap-3 rounded-xl py-2.5 text-[15px] font-semibold transition-[background-color,border-color,color,opacity,scale] duration-300 active:scale-[.98] ${
    arrow ? "pl-5 pr-2.5" : "px-5 py-3"
  } ${styles[variant]} ${shine ? "btn-shine" : ""} ${className}`;
  const content = (
    <span className="inline-flex items-center gap-3">
      <span className="inline-flex items-center gap-2 py-0.5">{children}</span>
      {arrow && (
        <span className={`grid size-8 place-items-center overflow-hidden rounded-lg transition-colors ${arrowBox[variant]}`}>
          <LuArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      )}
    </span>
  );
  if (to)
    return (
      <MotionLink to={to} className={cls} {...rest}>
        {content}
      </MotionLink>
    );
  if (href)
    return (
      <motion.a href={href} className={cls} {...rest}>
        {content}
      </motion.a>
    );
  return (
    <motion.button className={cls} {...rest}>
      {content}
    </motion.button>
  );
}

export default Button;

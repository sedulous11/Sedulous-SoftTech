import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const ease = [0.77, 0, 0.18, 1];

/*
  Image that is revealed through a rising mask the first time it scrolls into
  view, then drifts slightly slower than the page as you scroll.
*/
function ParallaxImg({ src, alt = "", className = "", strength = 8 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <motion.div
      ref={ref}
      className={`overflow-hidden ${className}`}
      initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.2, ease }}
    >
      <motion.div
        className="h-full w-full"
        initial={reduce ? false : { scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.6, ease }}
      >
        <motion.img
          src={src}
          alt={alt}
          aria-hidden={alt ? undefined : true}
          loading="lazy"
          style={reduce ? undefined : { y, scale: 1 + strength / 50 }}
          className="h-full w-full object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

export default ParallaxImg;

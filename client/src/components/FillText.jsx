import { motion, useReducedMotion } from "framer-motion";

/*
  Section heading reveal: each line of words rises out of a mask as it scrolls
  into view, with a short cyan rule drawing underneath.
*/
function FillText({ text, as = "h2", className = "" }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(" ");
  const centered = className.includes("text-center");
  return (
    <Tag
      className={className}
      aria-label={text}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ show: { transition: { staggerChildren: 0.045 } } }}
    >
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "105%" }, show: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </span>
      <motion.span
        aria-hidden="true"
        className={`mt-5 block h-[3px] w-14 origin-left rounded-full bg-brand ${centered ? "mx-auto" : ""}`}
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] } } }}
      />
    </Tag>
  );
}

export default FillText;

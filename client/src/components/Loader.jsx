import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/*
  First-visit loading animation: the logo mark inside a ring that draws itself,
  then the screen lifts away. Shown once per browser session, under a second.
*/
function Loader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem("sedulous-loaded");
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (!show) return;
    try {
      sessionStorage.setItem("sedulous-loaded", "1");
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => setShow(false), reduce ? 200 : 1100);
    return () => clearTimeout(t);
  }, [show, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[90] grid place-items-center bg-[#060a12]"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="relative grid size-28 place-items-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="3" />
              <motion.circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="#12b0e6"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <motion.span
              className="grid size-16 place-items-center rounded-2xl bg-[#fff] shadow-[0_0_40px_rgba(18,176,230,.5)]"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.6, 1.08, 1], opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src="/mark.png" alt="" className="size-11" />
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Loader;

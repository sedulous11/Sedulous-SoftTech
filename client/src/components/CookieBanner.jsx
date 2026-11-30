import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuCookie } from "react-icons/lu";
import { getConsent, onConsent, setConsent } from "../lib/consent";

/* Asks once: analytics cookies only run after "Accept all" */
function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(!getConsent()), 1800);
    // "Cookie settings" in the footer clears the choice, which brings the banner back
    const off = onConsent((v) => v == null && setShow(true));
    return () => {
      clearTimeout(t);
      off();
    };
  }, []);
  const choose = (v) => {
    setConsent(v);
    setShow(false);
  };
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="theme-dark fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-[20px] border border-white/10 bg-[#0a1424]/92 p-5 text-white shadow-[0_30px_70px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-auto sm:mx-0 sm:p-6"
        >
          <div className="flex gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand/20 text-brand">
              <LuCookie aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="font-semibold">We use cookies</p>
              <p className="mt-1 text-[14px] leading-6 text-white/70">
                Essential cookies keep the site working. With your OK we also use analytics cookies to see which pages help visitors.{" "}
                <Link to="/cookie-policy" className="font-semibold text-brand transition-colors hover:text-white">
                  Cookie policy
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:flex sm:justify-end">
            <button type="button" onClick={() => choose("essential")} className="rounded-full border border-white/20 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-white/50">
              Essential only
            </button>
            <button type="button" onClick={() => choose("all")} className="rounded-full bg-brand px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0a90c0]">
              Accept all
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CookieBanner;

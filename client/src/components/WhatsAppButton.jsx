import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";
import { whatsappUrl } from "../lib/whatsapp";

/* Floating WhatsApp chat button (bottom-left), with a one-time greeting bubble */
function WhatsAppButton() {
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("wa-bubble") === "1";
    } catch {
      /* storage unavailable */
    }
    if (seen) return;
    const show = setTimeout(() => setBubble(true), 4000);
    const hide = setTimeout(() => {
      setBubble(false);
      try {
        sessionStorage.setItem("wa-bubble", "1");
      } catch {
        /* ignore */
      }
    }, 12000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-5 z-50 flex items-end gap-3">
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sedulous SoftTech on WhatsApp"
        className="group relative flex h-14 items-center rounded-full bg-[#25d366] px-3.5 text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,.7)] transition-transform duration-300 hover:scale-105"
      >
        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30 [animation-duration:2.4s]" />
        <SiWhatsapp aria-hidden="true" className="relative size-7 shrink-0" />
        <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-semibold transition-all duration-300 group-hover:ml-2 group-hover:max-w-[12rem] group-hover:pr-1 group-focus-visible:ml-2 group-focus-visible:max-w-[12rem]">
          Chat on WhatsApp
        </span>
      </a>
      <AnimatePresence>
        {bubble && (
          <motion.p
            initial={{ opacity: 0, x: -10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -10 }}
            className="mb-2 hidden rounded-2xl rounded-bl-sm bg-panel px-4 py-2.5 text-[14px] font-medium text-ink shadow-[0_14px_30px_-10px_rgba(0,0,0,.4)] ring-1 ring-line sm:block"
          >
            Hi! Need help with a project? Chat with us.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default WhatsAppButton;

import { Suspense, useEffect } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { BackToTop } from "../components/ScrollExtras";
import WhatsAppButton from "../components/WhatsAppButton";
import CookieBanner from "../components/CookieBanner";
import Loader from "../components/Loader";
import { initAnalytics, trackPage } from "../lib/analytics";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      // jump, don't glide: html has smooth scrolling for in-page links
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // lazy pages take a moment to render, so look for the target a few times
    let tries = 0;
    const id = setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el || ++tries > 20) {
        clearInterval(id);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
    return () => clearInterval(id);
  }, [pathname, hash]);
  return null;
}

/* Feeds the cursor position to whichever .card is under the pointer (for its glow) */
function useCardGlow() {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target instanceof Element ? e.target.closest(".card") : null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
}

function MainLayout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion();
  useCardGlow();
  useEffect(() => initAnalytics(), []);
  useEffect(() => {
    const t = setTimeout(() => trackPage(pathname), 300); // after the new title is set
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-md bg-night px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main">
        {/* page transition: each route fades and rises in */}
        <motion.div
          key={pathname}
          initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none", transform: "none" } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense
            fallback={
              <div className="grid min-h-[70vh] place-items-center" role="status" aria-label="Loading page">
                <span className="size-10 animate-spin rounded-full border-[3px] border-line border-t-brand" />
              </div>
            }
          >
            {outlet}
          </Suspense>
        </motion.div>
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
      <CookieBanner />
      <Loader />
    </>
  );
}

export default MainLayout;

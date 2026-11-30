import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuPlus } from "react-icons/lu";
import Container from "./Container";
import { Reveal } from "./Reveal";
import FaqArt from "./FaqArt";
import { faqs, company } from "../data/site";

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="kicker">FAQ</p>
          <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.18] tracking-[-0.025em] sm:text-[2.5rem]">Questions we hear often</h2>
          <p className="mt-5 text-lg leading-8">
            Something else on your mind? Write to{" "}
            <a href={`mailto:${company.email}`} className="link">
              {company.email}
            </a>
            .
          </p>
          <FaqArt className="mx-auto mt-10 hidden sm:block lg:mx-0" />
        </Reveal>
        <Reveal delay={0.1} className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`rounded-2xl transition-all duration-300 ${isOpen ? "card" : "border border-line bg-panel hover:border-brand/40 hover:shadow-[0_10px_24px_-16px_rgba(10,37,64,.35)]"}`}>
                <h3 className="font-sans">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[17px] font-bold text-ink"
                  >
                    {f.q}
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-night text-ink" : "bg-soft text-ink"}`}>
                      <LuPlus aria-hidden="true" className="size-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-6 pb-6 text-[16px] leading-7">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}

export default Faq;

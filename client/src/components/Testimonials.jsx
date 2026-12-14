import { useEffect, useState } from "react";
import useHoverPause from "../lib/useHoverPause";
import { motion, useReducedMotion } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuStar } from "react-icons/lu";
import Container from "./Container";
import SectionHeading from "./SectionHeading";

/*
  Testimonial slider: two large cards per view (one on phones), a hexagon photo,
  the quote, then the date and the rating along the bottom. Arrows and dots move
  between cards, and it slides on by itself, pausing while someone points at a card.
  Renders nothing until real quotes are added in data/extra.js, so the site never
  shows invented reviews.
*/

const hexagon = "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)";

function usePerView() {
  const query = "(min-width: 768px)";
  const [two, setTwo] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setTwo(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return two ? 2 : 1;
}

function Stars({ value }) {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, n) => {
        const fill = Math.max(0, Math.min(1, value - n));
        return (
          <span key={n} className="relative size-4">
            <LuStar className="absolute inset-0 size-4 text-line" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <LuStar className="size-4 fill-[#f5a524] text-[#f5a524]" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

function Card({ t }) {
  return (
    <figure className="flex h-full flex-col rounded-[24px] bg-night-2 p-7 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_-34px_rgba(9,20,40,.45)] sm:p-10">
      <figcaption className="flex items-center gap-4 sm:gap-5">
        {t.photo ? (
          <img src={t.photo} alt="" loading="lazy" style={{ clipPath: hexagon }} className="size-16 shrink-0 object-cover sm:size-[76px]" />
        ) : (
          <span aria-hidden="true" style={{ clipPath: hexagon }} className="grid size-16 shrink-0 place-items-center bg-brand text-[1.5rem] font-semibold text-white sm:size-[76px]">
            {t.name.charAt(0)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-[17px] font-semibold text-ink sm:text-[19px]">{t.name}</span>
          <span className="mt-0.5 block text-[14px] text-slate sm:text-[15px]">{[t.role, t.org].filter(Boolean).join(", ")}</span>
        </span>
      </figcaption>
      <blockquote className="mt-7 flex-1 text-[18px] leading-[1.55] tracking-[-0.01em] text-ink sm:mt-9 sm:text-[22px]">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      {(t.date || t.rating > 0) && (
        <div className="mt-8 flex min-h-[54px] items-center justify-between gap-4 border-t border-line pt-6 sm:mt-10">
          <span className="text-[14px] text-slate">{t.date}</span>
          {t.rating > 0 && (
            <span className="flex items-center gap-2.5" aria-label={`Rated ${t.rating} out of 5`}>
              <span className="text-[18px] font-semibold text-ink">{Number(t.rating).toFixed(1)}</span>
              <Stars value={t.rating} />
            </span>
          )}
        </div>
      )}
    </figure>
  );
}

function Testimonials({ items, kicker, title, intro }) {
  const reduce = useReducedMotion();
  const per = usePerView();
  const [page, setPage] = useState(0);
  const { paused, bind: hover } = useHoverPause();
  const count = items?.length ?? 0;
  const pages = Math.max(1, count - per + 1);
  const at = Math.min(page, pages - 1);

  // moves on every 6 seconds; pointing at a card pauses it, and using the arrows,
  // dots or a swipe simply restarts the 6-second count instead of stopping it
  useEffect(() => {
    if (paused || reduce || pages < 2) return;
    const id = setTimeout(() => setPage((p) => (Math.min(p, pages - 1) + 1) % pages), 6000);
    return () => clearTimeout(id);
  }, [paused, reduce, pages, at]);

  if (!count) return null;
  const go = (n) => setPage((n + pages) % pages);
  const btn =
    "grid size-11 place-items-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white disabled:opacity-40";

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading kicker={kicker} title={title} intro={intro} />
        <div className="mt-10 overflow-hidden sm:mt-14" role="region" aria-roledescription="carousel" aria-label={title}>
          <motion.ul
            {...hover}
            className="flex md:-mx-2.5"
            animate={{ x: `-${(at * 100) / per}%` }}
            transition={reduce ? { duration: 0 } : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            drag={pages > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(at + 1);
              else if (info.offset.x > 60) go(at - 1);
            }}
          >
            {items.map((t, i) => (
              <li
                key={`${t.name}-${i}`}
                aria-hidden={i < at || i >= at + per}
                className="w-full shrink-0 md:w-1/2 md:px-2.5"
              >
                <Card t={t} />
              </li>
            ))}
          </motion.ul>
        </div>
        {pages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-5">
            <button type="button" aria-label="Previous testimonials" onClick={() => go(at - 1)} className={btn}>
              <LuChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <div className="flex items-center gap-2.5">
              {Array.from({ length: pages }, (_, n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`Show testimonial ${n + 1}`}
                  aria-current={n === at}
                  onClick={() => go(n)}
                  className={`h-2 rounded-full transition-all duration-500 ${n === at ? "w-6 bg-brand" : "w-2 bg-line hover:bg-slate/50"}`}
                />
              ))}
            </div>
            <button type="button" aria-label="Next testimonials" onClick={() => go(at + 1)} className={btn}>
              <LuChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}

export default Testimonials;

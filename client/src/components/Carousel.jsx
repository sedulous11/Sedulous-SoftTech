import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

/*
  Swipeable carousel built on native scroll-snap (works with touch, trackpad and keyboard).
  Arrow buttons scroll by one card; dots show the position.
*/
function Carousel({ items, renderItem, itemClass = "w-[86%] sm:w-[440px]", label = "Carousel" }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    const onScroll = () => {
      const card = el.firstElementChild;
      const step = card ? card.getBoundingClientRect().width + 24 : 1;
      setActive(Math.round(el.scrollLeft / step));
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollTo = (i) => {
    const el = track.current;
    const card = el.children[Math.max(0, Math.min(items.length - 1, i))];
    if (card) el.scrollTo({ left: card.offsetLeft - el.firstElementChild.offsetLeft, behavior: "smooth" });
  };

  const btn =
    "grid size-12 place-items-center rounded-full border border-line bg-panel text-ink transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <div aria-roledescription="carousel" aria-label={label}>
      <ul ref={track} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-10 pt-2 sm:-mx-8 sm:px-8">
        {items.map((item, i) => (
          <li key={i} className={`shrink-0 snap-start ${itemClass}`} aria-label={`${i + 1} of ${items.length}`}>
            {renderItem(item, i)}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-6">
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to item ${i + 1}`}
              aria-current={i === active}
              onClick={() => scrollTo(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-brand" : "w-2 bg-line hover:bg-slate/40"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous" disabled={edges.start} onClick={() => scrollTo(active - 1)} className={btn}>
            <LuChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" aria-label="Next" disabled={edges.end} onClick={() => scrollTo(active + 1)} className={btn}>
            <LuChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Carousel;

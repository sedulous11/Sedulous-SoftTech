import { Children, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

/*
  Cards in a row you can swipe on small screens, with dots and arrows underneath
  (the pattern from the Maa Siddheshwari and CupidCoder sites). From the `from`
  breakpoint up it becomes a normal grid using `grid` classes.
  Breakpoint classes are written out in full so Tailwind can see them.
*/
const modes = {
  sm: {
    track: "sm:grid sm:overflow-visible sm:mx-0 sm:px-0 sm:snap-none",
    item: "sm:w-auto",
    hide: "sm:hidden",
    width: "w-[84%]",
  },
  md: {
    track: "sm:-mx-8 sm:px-8 sm:scroll-px-8 md:grid md:overflow-visible md:mx-0 md:px-0 md:snap-none",
    item: "md:w-auto",
    hide: "md:hidden",
    width: "w-[84%] sm:w-[46%]",
  },
  lg: {
    track: "sm:-mx-8 sm:px-8 sm:scroll-px-8 lg:grid lg:overflow-visible lg:mx-0 lg:px-0 lg:snap-none",
    item: "lg:w-auto",
    hide: "lg:hidden",
    width: "w-[84%] sm:w-[46%] md:w-[40%]",
  },
};

/* scroll the row so item i lines up with the start */
function scrollToItem(el, i) {
  const kid = el?.children[Math.max(0, Math.min(el.children.length - 1, i))];
  if (!kid) return;
  el.scrollTo({ left: kid.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: "smooth" });
}

function SwipeDeck({ children, from = "sm", grid = "", width, label = "Cards", className = "" }) {
  const ref = useRef(null);
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);
  const m = modes[from];

  // the card whose left edge is closest to the start of the track is "active"
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const kids = [...el.children];
      const left = el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).paddingLeft);
      let best = 0;
      let dist = Infinity;
      kids.forEach((k, i) => {
        const d = Math.abs(k.getBoundingClientRect().left - left);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      // at the very end, light the last dot
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = kids.length - 1;
      setActive(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // When the row first scrolls into view it nudges sideways once (a hint that it swipes),
  // then moves on by itself every few seconds. Pointing at it with a mouse pauses it;
  // a touch, swipe or button press gives the visitor 8 seconds, then it carries on.
  const reduce = useReducedMotion();
  const touched = useRef(0); // time until which a touch/swipe/button press holds it still
  const pointing = useRef(false);
  const activeRef = useRef(0);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const swipes = () => el.scrollWidth > el.clientWidth + 8; // false once it has become a grid
    const hold = () => (touched.current = Date.now() + 8000);
    const enter = (e) => {
      if (e.pointerType === "mouse" && (e.movementX || e.movementY)) pointing.current = true;
    };
    const leave = () => (pointing.current = false);
    el.addEventListener("pointerdown", hold, { passive: true });
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("pointermove", enter, { passive: true });
    el.addEventListener("pointerleave", leave, { passive: true });
    let visible = false;
    let nudged = false;
    let timer;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !nudged && swipes()) {
        nudged = true;
        timer = setTimeout(() => {
          el.style.scrollSnapType = "none";
          el.scrollTo({ left: 56, behavior: "smooth" });
          setTimeout(() => {
            el.scrollTo({ left: 0, behavior: "smooth" });
            setTimeout(() => (el.style.scrollSnapType = ""), 500);
          }, 550);
        }, 500);
      }
    }, { threshold: 0.6 });
    io.observe(el);
    const id = setInterval(() => {
      if (!visible || pointing.current || Date.now() < touched.current || !swipes()) return;
      const next = activeRef.current >= el.children.length - 1 ? 0 : activeRef.current + 1;
      scrollToItem(el, next);
    }, 4500);
    return () => {
      io.disconnect();
      clearInterval(id);
      clearTimeout(timer);
      el.removeEventListener("pointerdown", hold);
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("pointermove", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [reduce]);

  const go = (i) => scrollToItem(ref.current, i);


  return (
    <div className={className}>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        className={`-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${m.track} ${grid}`}
      >
        {items.map((child, i) => (
          <div key={i} className={`shrink-0 snap-start ${width ?? m.width} ${m.item}`}>
            {child}
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <div className={`mt-5 flex items-center justify-center gap-3 ${m.hide}`}>
          <button
            type="button"
            onClick={() => { touched.current = Date.now() + 8000; go(active - 1); }}
            disabled={active === 0}
            aria-label="Previous"
            className="grid size-9 place-items-center rounded-full border border-line bg-panel text-ink transition-opacity disabled:opacity-35"
          >
            <LuChevronLeft aria-hidden="true" className="size-4" />
          </button>
          <div className="flex items-center gap-1.5">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => { touched.current = Date.now() + 8000; go(i); }}
                aria-label={`Show item ${i + 1}`}
                aria-current={i === active}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-brand" : "w-1.5 bg-slate/40"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => { touched.current = Date.now() + 8000; go(active + 1); }}
            disabled={active === items.length - 1}
            aria-label="Next"
            className="grid size-9 place-items-center rounded-full border border-line bg-panel text-ink transition-opacity disabled:opacity-35"
          >
            <LuChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default SwipeDeck;

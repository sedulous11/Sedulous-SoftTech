import useHoverPause from "../lib/useHoverPause";

/*
  Endless horizontal strip. Items are repeated so the loop never shows a gap,
  and the strip pauses while someone actually points at it (not when the page
  merely scrolls under a resting mouse).
*/
function Marquee({ items, renderItem, reverse = false, slow = false, repeat = 2, label, gap = "gap-4" }) {
  // make sure one half of the strip is wider than any screen
  const base = Array.from({ length: Math.max(1, Math.ceil(12 / items.length)) }, () => items).flat();
  const loop = Array.from({ length: repeat }, () => base).flat();
  const { paused, bind } = useHoverPause();
  return (
    <div
      {...bind}
      data-paused={paused || undefined}
      className="marquee-wrap relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
      role="region"
      aria-label={label}
    >
      <ul className={`flex w-max ${gap} py-3 ${reverse ? "marquee-reverse" : "marquee"} ${slow ? "marquee-slow" : ""}`}>
        {loop.map((item, i) => (
          <li key={i} aria-hidden={i >= items.length} className="shrink-0">
            {renderItem(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Marquee;

import { LuQuote } from "react-icons/lu";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import SwipeDeck from "./SwipeDeck";

/*
  Testimonial cards. Renders nothing until real quotes are added in data/extra.js,
  so the site never shows invented reviews.
*/
function Testimonials({ items, kicker, title, dark = false }) {
  if (!items?.length) return null;
  return (
    <section className={`py-20 sm:py-24 lg:py-28 ${dark ? "theme-dark border-y border-line bg-night-2" : ""}`}>
      <Container>
        <SectionHeading kicker={kicker} title={title} />
        <SwipeDeck from="md" grid="md:grid-cols-2 md:gap-5 lg:grid-cols-3" label={title} className="mt-10 sm:mt-14">
          {items.map((t) => (
            <figure key={t.name} className="card group relative flex h-full flex-col rounded-[20px] p-7 transition-all duration-500 hover:-translate-y-1">
              <LuQuote aria-hidden="true" className="size-9 text-brand transition-transform duration-500 group-hover:-rotate-6" />
              <blockquote className="mt-4 flex-1 text-[16px] leading-7 text-ink">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                {t.photo && <img src={t.photo} alt="" loading="lazy" className="size-11 rounded-full object-cover" />}
                <span>
                  <span className="block font-semibold text-ink">{t.name}</span>
                  <span className="block text-[13.5px] text-slate">{[t.role, t.org].filter(Boolean).join(", ")}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </SwipeDeck>
      </Container>
    </section>
  );
}

export default Testimonials;

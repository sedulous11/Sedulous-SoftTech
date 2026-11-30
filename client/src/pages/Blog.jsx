import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { LuArrowUpRight, LuClock, LuSearch, LuFlame, LuHash, LuX, LuCalendarDays } from "react-icons/lu";
import Container from "../components/Container";
import PageHeader, { GlassCard } from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import Tilt from "../components/Tilt";
import { Reveal } from "../components/Reveal";
import BlogDeck from "../components/BlogDeck";
import { articles, categories, topics, formatDate } from "../lib/blog";
import Seo from "../components/Seo";

const ease = [0.22, 1, 0.36, 1];
const newest = [...articles].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
const featured = newest[0];

/* author · date · reading time */
function Meta({ a, light = false }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] ${light ? "text-white/70" : "text-slate"}`}>
      <span className="inline-flex items-center gap-1.5">
        <img src={a.author.avatar} alt="" className="size-5 rounded-full bg-[#fff] p-0.5" />
        {a.author.name}
      </span>
      {a.date && (
        <span className="inline-flex items-center gap-1">
          <LuCalendarDays aria-hidden="true" className="size-3.5" />
          <time dateTime={a.date}>{formatDate(a.date)}</time>
        </span>
      )}
      <span className="inline-flex items-center gap-1">
        <LuClock aria-hidden="true" className="size-3.5" />
        {a.readTime}
      </span>
    </p>
  );
}

/* Header panel: search that jumps to the results */
function SearchPanel({ q, setQ }) {
  return (
    <GlassCard>
      <p className="font-display text-[1.15rem] font-semibold">Looking for something?</p>
      <form
        role="search"
        className="mt-4"
        onSubmit={(e) => {
          e.preventDefault();
          document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <label className="flex items-center gap-2.5 rounded-xl bg-white/10 px-4 py-3 ring-1 ring-white/15 transition-all focus-within:bg-white/15 focus-within:ring-brand">
          <LuSearch aria-hidden="true" className="size-4 text-white/60" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" aria-label="Search articles" className="min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-white/50" />
        </label>
      </form>
      <p className="mt-4 text-[13px] text-white/55">Popular topics</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {topics.slice(0, 5).map((t) => (
          <a key={t.tag} href={`?tag=${encodeURIComponent(t.tag)}#browse`} className="rounded-full bg-white/10 px-3 py-1 text-[13px] font-semibold text-white/85 ring-1 ring-white/15 transition-colors hover:bg-brand hover:text-white">
            #{t.tag}
          </a>
        ))}
      </div>
    </GlassCard>
  );
}

function ArticleCard({ a }) {
  return (
    <Tilt className="h-full" max={4}>
      <Link to={`/blog/${a.slug}`} className="card group flex h-full flex-col overflow-hidden rounded-[20px] transition-all duration-500 hover:-translate-y-1">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img src={a.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
          <span className="absolute left-4 top-4 rounded-full bg-[#050c18]/70 px-3 py-1 text-[12.5px] font-semibold text-white backdrop-blur">{a.category}</span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <Meta a={a} />
          <h3 className="mt-3 text-[1.2rem] font-semibold leading-snug text-ink transition-colors group-hover:text-brand-deep">{a.title}</h3>
          <p className="mt-2 line-clamp-2 text-[15px] leading-6 text-slate">{a.excerpt}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14.5px] font-semibold text-brand-deep">
            Read article <LuArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Tilt>
  );
}

function Blog() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const cat = params.get("category") ?? "All";
  const tag = params.get("tag") ?? "";
  const update = (k, v) => {
    const next = new URLSearchParams(params);
    if (v && v !== "All") next.set(k, v);
    else next.delete(k);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return newest.filter(
      (a) =>
        (cat === "All" || a.category === cat) &&
        (!tag || a.tags.includes(tag)) &&
        (!needle || [a.title, a.excerpt, a.category, ...a.tags, ...a.body].join(" ").toLowerCase().includes(needle)),
    );
  }, [q, cat, tag]);
  const popular = articles.filter((a) => a.popular);

  return (
    <>
      <Seo title={"Blog"} description={"Practical articles on software, IoT devices and data from the Sedulous SoftTech engineering team."} image={"/photos/laptop-work.webp"} />
      {/* 1. Hero with search */}
      <PageHeader
        image="/photos/laptop-work.webp"
        crumbs={[{ label: "Blog" }]}
        title="Notes from the workshop"
        intro="Practical writing on software, devices and data, from the team that builds them."
        aside={<SearchPanel q={q} setQ={(v) => update("q", v)} />}
      />

      {/* 2. Featured article */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading kicker="Featured article" title="Start here" />
          <Reveal className="mt-10 sm:mt-12">
            <Tilt max={2.5}>
              <Link to={`/blog/${featured.slug}`} className="theme-dark group relative isolate grid overflow-hidden rounded-[24px] bg-night ring-1 ring-line lg:grid-cols-[1.1fr_0.9fr]">
                <div className="relative min-h-[240px] overflow-hidden sm:min-h-[340px]">
                  <img src={featured.image} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,var(--color-night)_100%)] max-lg:bg-[linear-gradient(180deg,transparent_45%,var(--color-night)_100%)]" />
                  <span className="absolute left-5 top-5 rounded-full bg-brand px-3.5 py-1.5 text-[12.5px] font-bold text-white">Featured · {featured.category}</span>
                </div>
                <div className="relative flex flex-col justify-center p-7 sm:p-10">
                  <div aria-hidden="true" className="aurora -z-10 opacity-40" />
                  <Meta a={featured} light />
                  <h2 className="mt-4 text-[1.6rem] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[2rem]">{featured.title}</h2>
                  <p className="mt-4 text-[16.5px] leading-8 text-ink/75">{featured.excerpt}</p>
                  <span className="mt-7 inline-flex items-center gap-3 text-[15px] font-semibold text-white">
                    Read article
                    <span className="grid size-10 place-items-center rounded-full bg-[#fff] text-[#0a1424] transition-all duration-500 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white">
                      <LuArrowUpRight aria-hidden="true" className="size-5" />
                    </span>
                  </span>
                </div>
              </Link>
            </Tilt>
          </Reveal>
        </Container>
      </section>

      {/* 3. Latest articles: the 3D deck */}
      <BlogDeck posts={newest} />

      {/* 4–9. Categories, filters, search results as article cards, popular articles and trending topics */}
      <section id="browse" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeading kicker="All articles" title="Browse by topic" />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px] lg:gap-12">
            <div>
              {/* search + category filters */}
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <label className="flex flex-1 items-center gap-2.5 rounded-full border border-line bg-panel px-5 py-3 transition-all focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/15">
                  <LuSearch aria-hidden="true" className="size-4 text-slate" />
                  <input value={q} onChange={(e) => update("q", e.target.value)} placeholder="Search articles" aria-label="Search articles" className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-slate/70" />
                  {q && (
                    <button type="button" aria-label="Clear search" onClick={() => update("q", "")} className="text-slate transition-colors hover:text-ink">
                      <LuX aria-hidden="true" className="size-4" />
                    </button>
                  )}
                </label>
                <LayoutGroup>
                  <div role="group" aria-label="Blog categories" className="flex flex-wrap gap-1.5">
                    {["All", ...categories].map((c) => {
                      const on = cat === c;
                      return (
                        <button key={c} type="button" aria-pressed={on} onClick={() => update("category", c)} className={`relative rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${on ? "text-white" : "border border-line text-slate hover:text-ink"}`}>
                          {on && <motion.span layoutId="blog-cat" aria-hidden="true" className="absolute inset-0 rounded-full bg-[linear-gradient(145deg,#12b0e6_0%,#0a7fb0_100%)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                          <span className="relative">{c}</span>
                        </button>
                      );
                    })}
                  </div>
                </LayoutGroup>
              </div>
              {tag && (
                <p className="mt-4 flex items-center gap-2 text-[14.5px] text-slate">
                  Topic:
                  <button type="button" onClick={() => update("tag", "")} className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-[13px] font-semibold text-white transition-colors hover:bg-brand-deep">
                    #{tag} <LuX aria-hidden="true" className="size-3.5" />
                  </button>
                </p>
              )}
              <p className="mt-6 text-[14px] text-slate" aria-live="polite">
                {results.length} {results.length === 1 ? "article" : "articles"}
              </p>
              <motion.div layout className="mt-4 grid gap-5 sm:grid-cols-2">
                <AnimatePresence mode="popLayout" initial={false}>
                  {results.map((a) => (
                    <motion.div key={a.slug} layout initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.45, ease }}>
                      <ArticleCard a={a} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
              {!results.length && (
                <div className="card mt-2 rounded-[20px] p-10 text-center">
                  <p className="font-semibold text-ink">No articles match that yet.</p>
                  <button type="button" onClick={() => setParams({}, { replace: true, preventScrollReset: true })} className="mt-3 text-[15px] font-semibold text-brand-deep transition-colors hover:text-ink">
                    Clear search and filters
                  </button>
                </div>
              )}
            </div>

            {/* sidebar: popular articles and trending topics */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="card rounded-[20px] p-6">
                <p className="flex items-center gap-2 font-display text-[1.05rem] font-semibold text-ink">
                  <LuFlame aria-hidden="true" className="size-5 text-[#f97316]" /> Popular articles
                </p>
                <ol className="mt-4 space-y-4">
                  {popular.map((a, i) => (
                    <li key={a.slug}>
                      <Link to={`/blog/${a.slug}`} className="group flex gap-3">
                        <span className="font-display text-[1.4rem] font-semibold leading-none text-brand/40 transition-colors group-hover:text-brand">{i + 1}</span>
                        <span>
                          <span className="block text-[14.5px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand-deep">{a.title}</span>
                          <span className="mt-1 block text-[12.5px] text-slate">{a.readTime}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="card rounded-[20px] p-6">
                <p className="flex items-center gap-2 font-display text-[1.05rem] font-semibold text-ink">
                  <LuHash aria-hidden="true" className="size-5 text-brand" /> Trending topics
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {topics.map((t) => {
                    const on = tag === t.tag;
                    return (
                      <button
                        key={t.tag}
                        type="button"
                        aria-pressed={on}
                        onClick={() => update("tag", on ? "" : t.tag)}
                        className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition-all duration-300 ${on ? "bg-brand text-white" : "border border-line text-slate hover:-translate-y-0.5 hover:border-brand/60 hover:text-ink"}`}
                      >
                        #{t.tag} <span className="opacity-60">{t.count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
      {/* newsletter subscription lives in the footer, on every page */}
    </>
  );
}

export default Blog;

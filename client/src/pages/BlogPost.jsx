import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { LuArrowLeft, LuArrowRight, LuClock, LuTag, LuCalendarDays, LuListTree, LuLink, LuCheck } from "react-icons/lu";
import { FaLinkedinIn, FaXTwitter, FaFacebookF } from "react-icons/fa6";
import { SiWhatsapp } from "react-icons/si";
import Container from "../components/Container";
import PageHeader, { GlassCard } from "../components/PageHeader";
import SectionHeading from "../components/SectionHeading";
import SwipeDeck from "../components/SwipeDeck";
import { Reveal } from "../components/Reveal";
import { PostCard } from "../sections/home/BlogSection";
import NotFound from "./NotFound";
import { company } from "../data/site";
import { articles, formatDate, slugify } from "../lib/blog";
import Seo from "../components/Seo";

/* highlights the heading currently being read */
function useActiveHeading(ids) {
  const key = ids.join("|");
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!key) return;
    const els = key.split("|").map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
  return active;
}

function Share({ url, title }) {
  const [copied, setCopied] = useState(false);
  const links = [
    { label: "LinkedIn", icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "X", icon: FaXTwitter, href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
    { label: "Facebook", icon: FaFacebookF, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { label: "WhatsApp", icon: SiWhatsapp, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  ];
  const btn = "grid size-10 place-items-center rounded-xl bg-brand-soft text-brand-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand hover:text-white";
  return (
    <div>
      <p className="text-[13px] font-semibold text-slate">Share this article</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {links.map(({ label, icon: Icon, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${label}`} className={btn}>
            <Icon aria-hidden="true" className="size-4" />
          </a>
        ))}
        <button
          type="button"
          aria-label="Copy link"
          className={btn}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            } catch {
              /* clipboard blocked */
            }
          }}
        >
          {copied ? <LuCheck aria-hidden="true" className="size-4" /> : <LuLink aria-hidden="true" className="size-4" />}
        </button>
      </div>
      {/* small confirmation that slides up from the bottom of the screen */}
      <AnimatePresence>
        {copied && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 left-1/2 z-[300] -ml-[90px] flex w-[180px] items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[14px] font-semibold text-night shadow-[0_18px_40px_-14px_rgba(9,20,40,.6)]"
          >
            <LuCheck aria-hidden="true" className="size-4" /> Link copied
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* how far through the article the reader is: fills the contents line, no page-wide bar */
function useReadProgress(ref) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 30%", "end 70%"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const label = useTransform(p, (v) => `${Math.round(Math.min(1, Math.max(0, v)) * 100)}% read`);
  return { p, label };
}

function BlogPost() {
  const { slug } = useParams();
  const i = articles.findIndex((p) => p.slug === slug);
  const post = articles[i];
  const ids = post?.headings ? post.headings.map(slugify) : [];
  const active = useActiveHeading(ids);
  const bodyRef = useRef(null);
  const read = useReadProgress(bodyRef);
  if (!post) return <NotFound />;

  const url = `${company.siteUrl}/blog/${post.slug}`;
  const prev = articles[(i - 1 + articles.length) % articles.length];
  const next = articles[(i + 1) % articles.length];
  // related: same category or shared tags first
  const score = (a) => (a.category === post.category ? 2 : 0) + a.tags.filter((t) => post.tags.includes(t)).length;
  const related = articles.filter((a) => a.slug !== post.slug).sort((a, b) => score(b) - score(a));

  return (
    <>
      <Seo title={post.title} description={post.excerpt} image={post.image} />
      {/* 1–5. Title, featured image, author, published date, reading time */}
      <PageHeader
        image={post.image}
        crumbs={[{ label: "Blog", to: "/blog" }, { label: post.category }]}
        title={post.title}
        aside={
          <GlassCard className="p-2">
            <img src={post.image} alt="" className="aspect-[16/10] w-full rounded-[14px] object-cover" />
            <div className="flex items-center justify-between px-3 py-3 text-[13.5px] font-semibold text-white/75">
              <span className="text-brand">{post.category}</span>
              <span className="inline-flex items-center gap-1.5"><LuClock aria-hidden="true" className="size-3.5" />{post.readTime}</span>
            </div>
          </GlassCard>
        }
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px] font-semibold text-white/85">
          <span className="inline-flex items-center gap-2.5">
            <img src={post.author.avatar} alt="" className="size-9 rounded-full bg-[#fff] p-1" />
            <span>
              <span className="block text-white">{post.author.name}</span>
              <span className="block text-[12.5px] font-medium text-white/60">{post.author.role}</span>
            </span>
          </span>
          {post.date && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15">
              <LuCalendarDays aria-hidden="true" className="size-3.5 text-brand" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15">
            <LuClock aria-hidden="true" className="size-3.5 text-brand" />
            {post.readTime}
          </span>
        </div>
      </PageHeader>

      <article ref={bodyRef} className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_290px] lg:gap-16">
          <div className="min-w-0 max-w-[720px]">
            {/* 6. Table of contents (phones and tablets; desktop has it in the sidebar) */}
            {ids.length > 0 && (
              <details className="card mb-10 rounded-[18px] p-5 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-ink">
                  <LuListTree aria-hidden="true" className="size-4 text-brand" /> In this article
                </summary>
                <ol className="mt-4 space-y-2 border-l border-line pl-4 text-[15px]">
                  {post.headings.map((h, n) => (
                    <li key={h}>
                      <a href={`#${ids[n]}`} className="text-slate transition-colors hover:text-brand-deep">
                        {h}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {/* 7–8. Content with headings and an illustration */}
            <div className="space-y-6 text-[18px] leading-[1.85] text-slate">
              <p className="border-l-4 border-brand pl-6 text-xl font-medium leading-9 text-ink">{post.excerpt}</p>
              {post.body.map((para, n) => (
                <div key={para.slice(0, 24)}>
                  {post.headings?.[n] && (
                    <h2 id={ids[n]} className="mb-3 mt-10 scroll-mt-28 font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-ink sm:text-[1.7rem]">
                      {post.headings[n]}
                    </h2>
                  )}
                  <p>{para}</p>
                  {n === 1 && post.figure && (
                    <Reveal as="figure" className="my-10">
                      <div className="group overflow-hidden rounded-[18px] ring-1 ring-line">
                        <img src={post.figure.src} alt={post.figure.caption} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                      </div>
                      <figcaption className="mt-3 text-center text-[14px] text-slate">{post.figure.caption}</figcaption>
                    </Reveal>
                  )}
                </div>
              ))}
            </div>

            {/* 10. Tags & categories */}
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-line pt-8">
              <Link to={`/blog?category=${encodeURIComponent(post.category)}#browse`} className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-brand-deep">
                <LuTag aria-hidden="true" className="size-3.5" /> {post.category}
              </Link>
              {post.tags.map((t) => (
                <Link key={t} to={`/blog?tag=${encodeURIComponent(t)}#browse`} className="rounded-full border border-line px-3.5 py-1.5 text-[13.5px] font-semibold text-slate transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/60 hover:text-ink">
                  #{t}
                </Link>
              ))}
            </div>

            {/* 9. Social sharing (phones and tablets) */}
            <div className="mt-8 lg:hidden">
              <Share url={url} title={post.title} />
            </div>

            {/* 11. Author bio */}
            <Reveal className="card mt-10 flex flex-col gap-5 rounded-[20px] p-6 sm:flex-row sm:items-center sm:p-7">
              <img src={post.author.avatar} alt="" className="size-16 shrink-0 rounded-2xl bg-[#fff] p-2 ring-1 ring-line" />
              <div>
                <p className="text-[13px] font-semibold text-brand-deep">Written by</p>
                <p className="mt-0.5 font-display text-[1.15rem] font-semibold text-ink">{post.author.name}</p>
                <p className="mt-1.5 text-[15px] leading-6 text-slate">{post.author.bio}</p>
              </div>
            </Reveal>

            {/* 13. Previous / next article */}
            <nav aria-label="More articles" className="mt-10 grid gap-3 sm:grid-cols-2">
              <Link to={`/blog/${prev.slug}`} className="card group flex items-center gap-4 rounded-[16px] p-5 transition-all duration-500 hover:-translate-y-1">
                <LuArrowLeft aria-hidden="true" className="size-5 shrink-0 text-brand transition-transform duration-500 group-hover:-translate-x-1" />
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold text-slate">Previous article</span>
                  <span className="block font-semibold leading-snug text-ink">{prev.title}</span>
                </span>
              </Link>
              <Link to={`/blog/${next.slug}`} className="card group flex items-center justify-end gap-4 rounded-[16px] p-5 text-right transition-all duration-500 hover:-translate-y-1">
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold text-slate">Next article</span>
                  <span className="block font-semibold leading-snug text-ink">{next.title}</span>
                </span>
                <LuArrowRight aria-hidden="true" className="size-5 shrink-0 text-brand transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </nav>
          </div>

          {/* desktop sidebar: table of contents and sharing */}
          <aside className="hidden space-y-5 lg:sticky lg:top-28 lg:block lg:self-start">
            {ids.length > 0 && (
              <div className="card rounded-[18px] p-6">
                <p className="flex items-center gap-2 font-semibold text-ink">
                  <LuListTree aria-hidden="true" className="size-4 text-brand" /> In this article
                </p>
                <ol className="relative mt-4 space-y-1 border-l border-line">
                  <motion.span aria-hidden="true" style={{ scaleY: read.p }} className="absolute -left-px top-0 h-full w-[2px] origin-top rounded-full bg-brand/45" />
                  {post.headings.map((h, n) => {
                    const on = active === ids[n];
                    return (
                      <li key={h} className="relative">
                        <a
                          href={`#${ids[n]}`}
                          className={`-ml-px block border-l-2 py-1.5 pl-4 text-[14.5px] leading-snug transition-all duration-300 ${on ? "border-brand font-semibold text-ink" : "border-transparent text-slate hover:text-ink"}`}
                        >
                          {h}
                        </a>
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-4 flex items-center gap-2 text-[12.5px] font-semibold text-slate">
                  <LuClock aria-hidden="true" className="size-3.5" /> <motion.span>{read.label}</motion.span>
                  <span aria-hidden="true">·</span> {post.readTime}
                </p>
              </div>
            )}
            <div className="card rounded-[18px] p-6">
              <Share url={url} title={post.title} />
            </div>
          </aside>
        </Container>
      </article>

      {/* 12. Related articles */}
      <section className="border-t border-line bg-soft py-20 sm:py-24">
        <Container>
          <SectionHeading kicker="Keep reading" title="Related articles" />
          <SwipeDeck from="md" grid="md:grid-cols-2 md:gap-6" label="Related articles" className="mt-10 sm:mt-12">
            {related.map((p) => (
              <PostCard key={p.slug} p={p} />
            ))}
          </SwipeDeck>
        </Container>
      </section>
      {/* 14. Newsletter subscription lives in the footer, on every page */}
    </>
  );
}

export default BlogPost;

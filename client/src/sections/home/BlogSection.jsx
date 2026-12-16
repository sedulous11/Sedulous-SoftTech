import { Link } from "react-router-dom";
import { LuArrowUpRight, LuClock } from "react-icons/lu";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import Button from "../../components/Button";
import SwipeDeck from "../../components/SwipeDeck";
import { posts } from "../../data/site";

export function PostCard({ p }) {
  return (
    <Link to={`/blog/${p.slug}`} className="card card-lift group flex h-full flex-col overflow-hidden rounded-[18px]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <span className="absolute left-4 top-4 rounded-full bg-panel px-3 py-1 text-[12.5px] font-bold text-ink">{p.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-1.5 text-[13px] font-semibold text-slate">
          <LuClock aria-hidden="true" className="size-3.5" /> {p.readTime}
        </p>
        <h3 className="mt-3 text-[1.15rem] font-extrabold leading-snug tracking-[-0.01em] transition-colors group-hover:text-brand-deep">{p.title}</h3>
        <p className="mt-2.5 line-clamp-2 text-[15px] leading-7">{p.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14.5px] font-bold text-brand-deep">
          Read article <LuArrowUpRight aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

function BlogSection() {
  return (
    <section className="bg-soft py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="News & insights"
            title="From our engineering blog"
            intro="Practical notes from our team on the projects and technology we work with every day."
          />
          <Button to="/blog" variant="outline" arrow className="shrink-0">
            View all articles
          </Button>
        </div>
        <SwipeDeck from="md" grid="md:grid-cols-3 md:gap-6" label="Latest articles" className="mt-10 sm:mt-12">
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} p={p} />
          ))}
        </SwipeDeck>
      </Container>
    </section>
  );
}

export default BlogSection;

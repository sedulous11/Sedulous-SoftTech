import { Link, useLocation } from "react-router-dom";
import { LuCalendarDays } from "react-icons/lu";
import Container from "../components/Container";
import PageHeader from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import NotFound from "./NotFound";
import { legal } from "../data/legal";
import { formatDate, slugify } from "../lib/blog";
import Seo from "../components/Seo";

/* Privacy Policy, Terms & Conditions and Cookie Policy share this layout */
function Legal() {
  const { pathname } = useLocation();
  const key = pathname.replace(/^\//, "");
  const doc = legal[key];
  if (!doc) return <NotFound />;
  return (
    <>
      <Seo title={doc.title} description={doc.intro} />
      <PageHeader image="/photos/office.webp" crumbs={[{ label: doc.title }]} title={doc.title} intro={doc.intro}>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13.5px] font-semibold text-white/85 ring-1 ring-white/15">
          <LuCalendarDays aria-hidden="true" className="size-4 text-brand" /> Last updated {formatDate(doc.updated)}
        </p>
      </PageHeader>
      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <p className="text-[13px] font-semibold text-slate">On this page</p>
            <ol className="mt-3 space-y-1 border-l border-line">
              {doc.sections.map((s) => (
                <li key={s.h}>
                  <a href={`#${slugify(s.h)}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[14.5px] text-slate transition-all duration-300 hover:border-brand hover:text-ink">
                    {s.h}
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-8 space-y-2 border-t border-line pt-6 text-[14px]">
              {Object.entries(legal)
                .filter(([k]) => k !== key)
                .map(([k, d]) => (
                  <Link key={k} to={`/${k}`} className="block font-semibold text-brand-deep transition-colors hover:text-ink">
                    {d.title}
                  </Link>
                ))}
            </div>
          </nav>
          <div className="max-w-[760px] space-y-10">
            {doc.sections.map((s, i) => (
              <Reveal key={s.h} delay={Math.min(i, 3) * 0.04}>
                <h2 id={slugify(s.h)} className="scroll-mt-28 font-display text-[1.4rem] font-semibold tracking-[-0.01em] text-ink">
                  {s.h}
                </h2>
                {s.p?.map((t) => (
                  <p key={t.slice(0, 30)} className="mt-3 text-[16.5px] leading-8 text-slate">
                    {t}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-3 space-y-2">
                    {s.list.map((t) => (
                      <li key={t.slice(0, 30)} className="flex gap-3 text-[16.5px] leading-7 text-slate">
                        <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-brand" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default Legal;

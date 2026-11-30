import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../data/site";

/*
  Desktop: the section pins and the projects slide sideways as you scroll.
  Mobile / reduced motion: a normal vertical list.
*/
function WorkPreview() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-58%"]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const heading = (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <SectionHeading
        kicker="Selected work"
        title="Running in the field today"
        intro="Apps and systems we've shipped for railway divisions, clinics and workforce teams."
      />
      <Link to="/portfolio" className="link shrink-0">
        View all work
      </Link>
    </div>
  );

  return (
    <>
      {/* desktop pinned horizontal scroll */}
      {!reduce && (
        <section ref={ref} className="relative hidden h-[280vh] lg:block">
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
            <Container>{heading}</Container>
            <motion.ul style={{ x }} className="mt-14 flex w-max gap-6 pl-[max(2rem,calc((100vw-1200px)/2+2rem))]">
              {projects.map((p) => (
                <li key={p.slug} className="w-[420px]">
                  <ProjectCard project={p} />
                </li>
              ))}
            </motion.ul>
            <Container className="mt-10">
              <div className="h-px w-full bg-white/10">
                <motion.div style={{ width: bar }} className="h-px bg-glow shadow-[0_0_12px_rgba(34,199,245,.9)]" />
              </div>
            </Container>
          </div>
        </section>
      )}

      {/* mobile / tablet */}
      <section className={`py-28 ${reduce ? "" : "lg:hidden"}`}>
        <Container>
          {heading}
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

export default WorkPreview;

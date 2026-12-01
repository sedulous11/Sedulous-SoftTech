import {
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiPostgresql, SiTailwindcss,
  SiJavascript, SiTypescript, SiFlutter, SiKotlin, SiSwift, SiAndroid, SiFirebase, SiPython,
  SiTensorflow, SiPytorch, SiOpencv, SiPandas, SiRaspberrypi, SiArduino, SiEspressif, SiMqtt,
  SiDocker, SiGooglecloud, SiGit, SiFigma,
} from "react-icons/si";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Marquee from "../../components/Marquee";
import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";

const groups = {
  Frontend: [
    [SiReact, "React", "#61DAFB"], [SiNextdotjs, "Next.js", "#000000"], [SiJavascript, "JavaScript", "#F7DF1E"],
    [SiTypescript, "TypeScript", "#3178C6"], [SiTailwindcss, "Tailwind CSS", "#06B6D4"], [SiFigma, "Figma", "#F24E1E"],
  ],
  Backend: [
    [SiNodedotjs, "Node.js", "#5FA04E"], [SiExpress, "Express", "#000000"], [SiMongodb, "MongoDB", "#47A248"],
    [SiMysql, "MySQL", "#4479A1"], [SiPostgresql, "PostgreSQL", "#4169E1"], [SiFirebase, "Firebase", "#FFCA28"],
  ],
  Mobile: [
    [SiAndroid, "Android", "#34A853"], [SiKotlin, "Kotlin", "#7F52FF"], [SiFlutter, "Flutter", "#02569B"],
    [SiSwift, "Swift", "#F05138"], [SiReact, "React Native", "#61DAFB"], [SiFirebase, "Firebase", "#FFCA28"],
  ],
  "AI & Data": [
    [SiPython, "Python", "#3776AB"], [SiTensorflow, "TensorFlow", "#FF6F00"], [SiPytorch, "PyTorch", "#EE4C2C"],
    [SiOpencv, "OpenCV", "#5C3EE8"], [SiPandas, "Pandas", "#150458"], [SiGooglecloud, "Google Cloud", "#4285F4"],
  ],
  "IoT & DevOps": [
    [SiRaspberrypi, "Raspberry Pi", "#A22846"], [SiArduino, "Arduino", "#00878F"], [SiEspressif, "ESP32", "#E7352C"],
    [SiMqtt, "MQTT", "#660066"], [SiDocker, "Docker", "#2496ED"], [SiGit, "Git", "#F05032"],
  ],
};

// "All" first, then each category; duplicates (React Native/Firebase) removed from All
const all = Object.values(groups)
  .flat()
  .filter((t, i, arr) => arr.findIndex((x) => x[1] === t[1]) === i);
const tabs = { All: all, ...groups };

function TechChip({ t }) {
  const [Icon, label, color] = t;
  return (
    <div className="card group flex items-center gap-3 rounded-[14px] py-3 pl-3 pr-5" style={{ "--c": color }}>
      <span className="grid size-11 place-items-center rounded-lg bg-night-2 ring-1 ring-line transition-colors duration-300 group-hover:bg-[#fff]">
        <Icon aria-hidden="true" className="size-6 text-slate transition-colors duration-300 group-hover:text-[var(--c)]" />
      </span>
      <span className="whitespace-nowrap text-[15px] font-semibold text-ink">{label}</span>
    </div>
  );
}

/* Technologies as continuously sliding strips; tabs filter by category (All first) */
function TechStack() {
  const names = Object.keys(tabs);
  const [tab, setTab] = useState("All");
  const items = tabs[tab];
  const half = Math.ceil(items.length / 2);

  return (
    <section className="overflow-hidden border-y border-line bg-night-2 py-16 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading
          center
          kicker="Technologies"
          title="Built with modern, scalable technologies"
          intro="Proven tools chosen for reliability, speed and easy long-term maintenance."
        />
        <div role="tablist" aria-label="Technology groups" className="no-scrollbar mx-auto mt-10 flex max-w-full gap-2 overflow-x-auto sm:w-fit">
          {names.map((n) => (
            <button
              key={n}
              type="button"
              role="tab"
              aria-selected={tab === n}
              onClick={() => setTab(n)}
              className={`shrink-0 rounded-xl border px-5 py-2.5 text-[15px] font-semibold transition-all duration-300 ${
                tab === n ? "border-brand bg-brand text-white shadow-[0_10px_20px_-10px_rgba(18,176,230,.9)]" : "border-line bg-panel text-slate hover:border-brand/50 hover:text-ink"
              }`}
            >
              {n}
              <span className={`ml-2 text-[12px] ${tab === n ? "text-white/80" : "text-slate/70"}`}>{tabs[n].length}</span>
            </button>
          ))}
        </div>
      </Container>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          role="tabpanel"
          aria-label={`${tab} technologies`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
          transition={{ duration: 0.4 }}
          className="mt-10 space-y-3"
        >
          {tab === "All" ? (
            <>
              <Marquee label="Technologies" items={items.slice(0, half)} renderItem={(t) => <TechChip t={t} />} gap="gap-3" />
              <Marquee label="More technologies" reverse items={items.slice(half)} renderItem={(t) => <TechChip t={t} />} gap="gap-3" />
            </>
          ) : (
            <Marquee label={`${tab} technologies`} items={items} renderItem={(t) => <TechChip t={t} />} gap="gap-3" />
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export default TechStack;

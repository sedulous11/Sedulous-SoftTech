import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { LuFingerprint, LuMapPin, LuUsers, LuFileText, LuCalculator, LuSlidersHorizontal } from "react-icons/lu";
import Container from "../../components/Container";
import Button from "../../components/Button";
import { Phone } from "../../components/Devices";
import { products } from "../../data/site";

const icons = [LuFingerprint, LuMapPin, LuUsers, LuFileText, LuCalculator, LuSlidersHorizontal];

/* Apple-style product moment: the phones tilt upright and grow as you scroll in */
function ProductShowcase() {
  const p = products[0];
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const spreadL = useTransform(scrollYProgress, [0, 1], [0, -8]);
  const spreadR = useTransform(scrollYProgress, [0, 1], [0, 8]);

  return (
    <section className="relative overflow-hidden bg-ink py-28 text-white sm:py-36">
      <div aria-hidden="true" className="absolute left-1/2 top-[45%] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(18,165,214,.45),rgba(91,108,255,.2),transparent)] blur-2xl" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[15px] font-semibold text-brand">Designed and built in-house</p>
          <h2 className="mt-4 text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-[4rem]">
            Biometric attendance. <span className="bg-gradient-to-r from-[#7fe0ff] via-white to-[#c9b5ff] bg-clip-text text-transparent">Hardware to payroll.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/70">{p.text}</p>
        </div>

        <div ref={ref} className="mx-auto mt-16 max-w-[560px] [perspective:1200px]">
          <motion.div style={reduce ? {} : { rotateX, scale, y }} className="flex items-end justify-center gap-6 [transform-style:preserve-3d]">
            <motion.div style={reduce ? {} : { rotate: spreadL }} className="w-[40%]">
              <Phone src={p.images[0]} alt="Biometric attendance app, fingerprint screen" />
            </motion.div>
            <motion.div style={reduce ? {} : { rotate: spreadR }} className="mb-10 w-[40%]">
              <Phone src={p.images[1]} alt="Biometric attendance app, IN and OUT screen" />
            </motion.div>
          </motion.div>
          {/* floor reflection */}
          <div aria-hidden="true" className="mx-auto mt-2 h-10 w-3/4 rounded-[50%] bg-brand/40 blur-2xl" />
        </div>

        <ul className="mx-auto mt-16 grid max-w-5xl gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f, i) => {
            const Icon = icons[i];
            return (
              <li key={f} className="flex items-center gap-4 bg-ink-2/80 px-6 py-6 backdrop-blur">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-indigo">
                  <Icon aria-hidden="true" className="size-5 text-white" />
                </span>
                <span className="text-[16px] font-semibold leading-6 text-white">{f}</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 text-center">
          <Button to="/contact" variant="light" arrow>
            Request a demo
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default ProductShowcase;

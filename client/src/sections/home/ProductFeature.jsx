import { motion } from "framer-motion";
import { LuCheck } from "react-icons/lu";
import Container from "../../components/Container";
import Button from "../../components/Button";
import { products } from "../../data/site";

function ProductFeature() {
  const p = products[0];
  return (
    <section className="py-28 sm:py-36">
      <Container>
        <div className="relative grid items-center gap-14 overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-panel-2 via-panel to-void px-6 py-16 sm:px-12 lg:grid-cols-[1fr_1.1fr] lg:px-16 lg:py-20">
          <div aria-hidden="true" className="absolute -left-20 top-1/2 size-[420px] -translate-y-1/2 rounded-full bg-glow/20 blur-[110px]" />
          <div className="relative order-2 flex items-end justify-center gap-5 [perspective:1000px] lg:order-1">
            {p.images.map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt={i ? "Biometric attendance app, IN and OUT screen" : "Biometric attendance app, fingerprint screen"}
                loading="lazy"
                initial={{ opacity: 0, y: 60, rotateY: i ? -25 : 25 }}
                whileInView={{ opacity: 1, y: 0, rotateY: i ? -12 : 12 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className={`w-[42%] max-w-[200px] drop-shadow-[0_40px_40px_rgba(0,0,0,.7)] ${i ? "mb-12" : ""}`}
              />
            ))}
          </div>

          <div className="relative order-1 lg:order-2">
            <p className="eyebrow-dot">
              <span className="size-1.5 rounded-full bg-signal shadow-[0_0_10px_2px_rgba(255,181,71,.7)]" aria-hidden="true" />
              Our own hardware
            </p>
            <h2 className="mt-4 text-[1.6rem] font-semibold leading-[1.18] tracking-[-0.02em] sm:text-[2.2rem]">{p.title}</h2>
            <p className="mt-5 text-lg leading-8 text-mist">{p.text}</p>
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-6 text-snow">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-glow/15 text-glow">
                    <LuCheck aria-hidden="true" className="size-3" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Button to="/contact" className="mt-10">
              Request a demo
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ProductFeature;

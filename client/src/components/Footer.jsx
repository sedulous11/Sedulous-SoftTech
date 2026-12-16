import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { LuMail, LuPhone, LuMapPin, LuChevronRight, LuSparkles } from "react-icons/lu";
import Container from "./Container";
import Button from "./Button";
import LiveClock from "./LiveClock";
import NewsletterForm from "./NewsletterForm";
import { setConsent } from "../lib/consent";
import Grain from "./Grain";
import SocialLinks from "./SocialLinks";
import { company, services } from "../data/site";
import { TalkArt } from "./art/LineArt";

const companyLinks = [
  { label: "About us", to: "/about" },
  { label: "Our work", to: "/portfolio" },
  { label: "Blog", to: "/blog" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

function FooterLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-1 text-white/65 transition-colors duration-300 hover:text-white">
      <LuChevronRight
        aria-hidden="true"
        className="-ml-5 size-4 text-brand opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:opacity-100"
      />
      <span className="transition-transform duration-300">{children}</span>
    </Link>
  );
}

function ContactRow({ icon: Icon, label, children, href }) {
  const Tag = href ? "a" : "div";
  return (
    <Tag href={href} className="group flex items-start gap-3.5">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/[.06] text-brand ring-1 ring-white/10 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand group-hover:text-white">
        <Icon aria-hidden="true" className="size-[18px]" />
      </span>
      <span className="pt-0.5">
        <span className="block text-[12px] font-semibold text-white/45">{label}</span>
        <span className="block text-[14px] font-semibold text-white/85 transition-colors group-hover:text-white">{children}</span>
      </span>
    </Tag>
  );
}

function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer className="theme-dark relative lg:mt-20 border-t border-line bg-night-2 text-white">
      {/* grain is clipped here, not on the footer, so the CTA card can overlap the section above */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Grain />
      </div>
      {/* call-to-action card overlapping the top edge */}
      <Container className="relative pt-12 lg:pt-0 lg:-translate-y-1/2">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[18px] bg-[radial-gradient(120%_140%_at_0%_0%,#2a6ae6_0%,#0f2c5c_45%,#070f1f_100%)] px-6 py-7 ring-1 ring-white/10 sm:px-10 sm:py-8"
        >
          <div aria-hidden="true" className="aurora" />
          <div aria-hidden="true" className="absolute -bottom-28 right-40 size-56 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between xl:gap-6">
            <div className="flex gap-5">
              <span className="hidden size-12 shrink-0 place-items-center rounded-xl bg-white/15 ring-1 ring-white/25 sm:grid xl:hidden">
                <LuSparkles aria-hidden="true" className="size-6 text-white" />
              </span>
              <div>
                <h2 className="text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[1.8rem] xl:whitespace-nowrap">
                  Have a project in mind? Let's talk.
                </h2>
                <p className="mt-2 max-w-xl text-[16px] leading-7 text-white/85 xl:max-w-[25rem]">
                  Get a free consultation and a rough estimate within one working day.
                </p>
              </div>
            </div>
            <TalkArt className="hidden w-[140px] shrink-0 xl:block" />
            <div className="grid shrink-0 gap-3 sm:flex sm:flex-wrap xl:flex-nowrap">
              <Button to="/contact" variant="light" arrow shine>
                Book a free consultation
              </Button>
              <Button href={`tel:${company.phones[1].replace(/-/g, "")}`} variant="on-photo">
                <LuPhone aria-hidden="true" /> Call us
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>

      {/* compact footer: brand + newsletter, two link columns, contact; then one bottom bar */}
      <Container className="mt-12 lg:-mt-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 pb-10 lg:grid-cols-[1.45fr_0.8fr_0.8fr_1.25fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3" aria-label="Sedulous SoftTech home">
              <span className="grid size-10 place-items-center rounded-xl bg-[#fff]">
                <img src="/mark.png" alt="" className="size-7" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-[-0.02em]">
                Sedulous <span className="text-brand">SoftTech</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-[14px] leading-6 text-white/60">
              IIT-led engineering for software, IoT devices and AI — trusted by Indian Railways, PSUs and growing businesses.
            </p>
            <p className="mt-5 text-[13px] font-semibold text-white/80">Get our notes in your inbox</p>
            <div className="mt-2 max-w-sm">
              <NewsletterForm source="footer" />
            </div>
          </div>

          <nav aria-label="Services">
            <h3 className="text-[14px] font-bold text-white">Services</h3>
            <ul className="mt-4 space-y-2 text-[14px]">
              {services.map((s) => (
                <li key={s.slug}>
                  <FooterLink to={`/services/${s.slug}`}>{s.title}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-[14px] font-bold text-white">Company</h3>
            <ul className="mt-4 space-y-2 text-[14px]">
              {companyLinks.map((l) => (
                <li key={l.to}>
                  <FooterLink to={l.to}>
                    {l.label}
                    {l.to === "/careers" && <span className="ml-2 rounded-full bg-brand px-2 py-px text-[11px] font-bold text-white">Hiring</span>}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-[14px] font-bold text-white">Get in touch</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <ContactRow icon={LuMail} label="Email" href={`mailto:${company.email}`}>
                {company.email}
              </ContactRow>
              <ContactRow icon={LuPhone} label="Phone" href={`tel:${company.phones[0].replace(/-/g, "")}`}>
                {company.phones[0]}
              </ContactRow>
              <ContactRow icon={LuMapPin} label={company.office.label}>
                {company.office.lines.join(", ")}
              </ContactRow>
            </div>
            <SocialLinks className="mt-5" />
          </div>
        </div>
      </Container>

      {/* bottom bar: live office time, legal links, copyright */}
      <div className="relative border-t border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(22,88,216,.18),transparent)]" />
        <Container className="relative">
          <div className="flex flex-col items-center gap-3 py-5 text-[13px] text-white/55 lg:flex-row lg:justify-between">
            <LiveClock compact />
            <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-4 gap-y-1.5">
              <Link to="/privacy-policy" className="transition-colors hover:text-white">Privacy</Link>
              <Link to="/terms" className="transition-colors hover:text-white">Terms</Link>
              <Link to="/cookie-policy" className="transition-colors hover:text-white">Cookies</Link>
              <button type="button" onClick={() => setConsent(null)} className="transition-colors hover:text-white">Cookie settings</button>
            </nav>
            <p className="text-center">© {new Date().getFullYear()} Sedulous SoftTech</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;

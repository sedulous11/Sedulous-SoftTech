import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuMenu, LuX, LuChevronDown, LuPhone } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";
import { whatsappUrl } from "../lib/whatsapp";
import Button from "./Button";
import ServiceIcon from "./ServiceIcon";
import { company, services } from "../data/site";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Services", to: "/services", menu: true },
  { label: "Work", to: "/portfolio" },
  { label: "Careers", to: "/careers" },
  { label: "Blogs", to: "/blog" },
];

function Logo({ light }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Sedulous SoftTech home">
      <span className="grid size-9 place-items-center rounded-xl bg-[#fff]">
        <img src="/mark.png" alt="" className="size-7" width="28" height="28" />
      </span>
      <span className={`font-display text-[17px] font-extrabold leading-none tracking-[-0.02em] transition-colors ${light ? "text-ink" : "text-ink"}`}>
        Sedulous <span className="text-brand">SoftTech</span>
      </span>
    </Link>
  );
}

function ServicesMenu({ light }) {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const active = pathname.startsWith("/services");
  // Menu state is tied to the current path, so it closes automatically on navigation
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === pathname;
  const setOpen = (v) => setOpenAt((prev) => ((typeof v === "function" ? v(prev === pathname) : v) ? pathname : null));
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") setOpenAt(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !ref.current.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${light ? "text-ink/85 hover:text-ink" : active ? "text-ink" : "text-slate hover:text-ink"}`}
      >
        Services
        <LuChevronDown aria-hidden="true" className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3"
          >
            <div className="grid grid-cols-2 gap-1 rounded-3xl border border-line bg-panel p-2 shadow-[0_30px_70px_-20px_rgba(0,0,0,.9)]">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="flex gap-3 rounded-2xl p-3 transition-colors hover:bg-soft"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand-deep">
                    <ServiceIcon name={s.icon} className="size-[18px]" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-bold text-ink">{s.title}</span>
                    <span className="mt-0.5 block text-[13px] leading-5 text-slate">{s.short}</span>
                  </span>
                </Link>
              ))}
              <Link
                to="/services"
                className="flex items-center justify-center rounded-2xl p-3 text-[14px] font-semibold text-brand-deep hover:bg-soft transition-colors"
              >
                All services
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Phones and tablets: a compact drop-down panel, services fold out, call/WhatsApp at the bottom */
function MobileMenu({ open }) {
  const { pathname } = useLocation();
  const [svcOpen, setSvcOpen] = useState(false);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden lg:hidden"
        >
          <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line px-3 pb-4 pt-3">
            <ul className="grid gap-0.5 sm:grid-cols-2 sm:gap-x-3">
              {links.map((l) =>
                l.menu ? (
                  <li key={l.to} className="sm:col-span-2">
                    <button
                      type="button"
                      aria-expanded={svcOpen}
                      onClick={() => setSvcOpen((o) => !o)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-[16px] font-semibold ${pathname.startsWith("/services") ? "bg-brand-soft text-brand-deep" : "text-ink"}`}
                    >
                      Services
                      <LuChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${svcOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {svcOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="grid gap-1 overflow-hidden px-1 py-1 sm:grid-cols-2"
                        >
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link to={`/services/${s.slug}`} className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-[14.5px] font-medium text-slate hover:bg-soft hover:text-ink transition-colors">
                                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand-deep">
                                  <ServiceIcon name={s.icon} className="size-4" />
                                </span>
                                {s.title}
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link to="/services" className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-[14.5px] font-semibold text-brand-deep hover:bg-soft transition-colors">
                              All services
                            </Link>
                          </li>
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.to === "/"}
                      className={({ isActive }) =>
                        `block rounded-xl px-3.5 py-3 text-[16px] font-semibold ${isActive ? "bg-brand-soft text-brand-deep" : "text-ink hover:bg-soft"}`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
            <div className="mt-3 grid gap-2.5 border-t border-line pt-4 sm:grid-cols-[1fr_auto_auto]">
              <Button to="/contact" arrow shine className="w-full">
                Get a quote
              </Button>
              <div className="grid grid-cols-2 gap-2.5 sm:contents">
                <a href={`tel:${company.phones[0].replace(/-/g, "")}`} className="flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-3 text-[14.5px] font-semibold text-ink">
                  <LuPhone aria-hidden="true" className="size-4 text-brand" /> Call
                </a>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-3 text-[14.5px] font-semibold text-ink">
                  <SiWhatsapp aria-hidden="true" className="size-4 text-[#25D366]" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === pathname;
  const setOpen = (v) => setOpenAt((prev) => ((typeof v === "function" ? v(prev === pathname) : v) ? pathname : null));
  const solid = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 ${solid ? "" : "theme-dark"}`}>
      <div
        className={`mx-auto max-w-[1200px] rounded-[18px] border transition-all duration-500 ${
          solid
            ? "border-line bg-night/85 shadow-[0_16px_40px_-18px_rgba(0,0,0,.35)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
      <div className="flex h-16 items-center justify-between gap-3 pl-4 pr-2 sm:pl-5 lg:gap-6">
        <Logo light={!solid} />

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {links.map((l) =>
            l.menu ? (
              <ServicesMenu key={l.to} light={!solid} />
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `nav-underline rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                    !solid ? "text-ink/85 hover:text-ink" : isActive ? "text-ink" : "text-slate hover:text-ink"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact" variant="light" arrow magnetic shine className="!py-2.5">
            Get a quote
          </Button>
        </div>

        <div className="ml-auto hidden sm:block lg:hidden">
          <Button to="/contact" variant="light" arrow shine className="!py-2">
            Get a quote
          </Button>
        </div>

        <button
          type="button"
          className={`grid size-11 place-items-center rounded-full lg:hidden ${solid ? "text-ink" : "text-ink"}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <LuX className="size-6" /> : <LuMenu className="size-6" />}
        </button>
      </div>
      <MobileMenu open={open} />
      </div>
    </header>
  );
}

export default Navbar;

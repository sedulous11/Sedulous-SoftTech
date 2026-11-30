import { LuMail, LuPhone, LuClock, LuMapPin } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";
import SocialLinks from "./SocialLinks";
import { whatsappUrl } from "../lib/whatsapp";
import { company } from "../data/site";

function ContactInfo() {
  return (
    <aside className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
      {[
        {
          icon: LuMail,
          title: "Email us",
          body: (
            <a href={`mailto:${company.email}`} className="font-semibold text-ink hover:text-brand-deep transition-colors">
              {company.email}
            </a>
          ),
        },
        {
          icon: LuPhone,
          title: "Call us",
          body: company.phones.map((p) => (
            <a key={p} href={`tel:${p.replace(/-/g, "")}`} className="block font-semibold text-ink hover:text-brand-deep transition-colors">
              {p}
            </a>
          )),
        },
        {
          icon: LuMapPin,
          title: company.office.label,
          body: (
            <address className="not-italic text-ink">
              {company.office.lines.join(", ")}
            </address>
          ),
        },
        {
          icon: SiWhatsapp,
          title: "WhatsApp",
          body: (
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-brand-deep transition-colors">
              Chat with us instantly
            </a>
          ),
        },
        { icon: LuClock, title: "Working hours", body: <span className="text-ink">{company.hours}</span> },
      ].map(({ icon: Icon, title, body }) => (
        <div key={title} className="card card-lift group flex gap-4 rounded-[14px] p-4 sm:p-5">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand-deep transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <div className="text-[15.5px] leading-7">
            <h2 className="font-sans text-sm font-bold text-slate">{title}</h2>
            <div className="mt-1">{body}</div>
          </div>
        </div>
      ))}
      <div className="pt-2 sm:col-span-2 lg:col-span-1">
        <p className="text-sm font-bold text-slate">Follow us</p>
        <SocialLinks className="mt-3" />
      </div>
    </aside>
  );
}

export default ContactInfo;

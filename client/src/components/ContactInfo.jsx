import { LuMail, LuPhone, LuClock, LuMapPin } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";
import SocialLinks from "./SocialLinks";
import SwipeDeck from "./SwipeDeck";
import { whatsappUrl } from "../lib/whatsapp";
import { company } from "../data/site";

/*
  Ways to reach us laid out side by side: five cards in one row on wide screens,
  two rows on tablets and a swipeable row on phones, with the social links in a
  strip underneath.
*/
function ContactInfo() {
  const items = [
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
        <a key={p} href={`tel:${p.replace(/-/g, "")}`} className="block whitespace-nowrap font-semibold text-ink hover:text-brand-deep transition-colors">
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
  ];
  return (
    <aside>
      <SwipeDeck from="md" grid="md:grid-cols-3 md:gap-4 md:*:first:col-span-2 xl:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] xl:*:first:col-span-1" label="Ways to contact us">
        {items.map(({ icon: Icon, title, body }) => (
          <div key={title} className="card card-lift group relative flex h-full flex-col overflow-hidden rounded-[18px] p-5 sm:p-6">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand-deep transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand group-hover:text-white">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            <h2 className="mt-5 font-sans text-sm font-bold text-slate">{title}</h2>
            <div className="mt-1.5 text-[15px] leading-7 [overflow-wrap:anywhere]">{body}</div>
          </div>
        ))}
      </SwipeDeck>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[18px] border border-line px-5 py-4">
        <p className="text-sm font-bold text-slate">Follow us</p>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-line sm:block" />
        <SocialLinks />
      </div>
    </aside>
  );
}

export default ContactInfo;

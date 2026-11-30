import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { company } from "../data/site";


const items = [
  { key: "linkedin", label: "LinkedIn", icon: FaLinkedinIn },
  { key: "facebook", label: "Facebook", icon: SiFacebook },
  { key: "instagram", label: "Instagram", icon: SiInstagram },
  { key: "x", label: "X (Twitter)", icon: SiX },
];

/* Social profile icons; URLs come from company.social in data/site.js */
function SocialLinks({ className = "" }) {
  const btn =
    "grid size-10 place-items-center rounded-xl border border-line text-ink/80 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-white";
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map(({ key, label, icon: Icon }) => (
        <li key={key}>
          <a href={company.social[key]} target="_blank" rel="noopener noreferrer" aria-label={`Sedulous SoftTech on ${label}`} className={btn}>
            <Icon aria-hidden="true" className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;

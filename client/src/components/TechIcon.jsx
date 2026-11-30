import { LuCode } from "react-icons/lu";
import { techMap } from "../lib/techIcons";

function TechIcon({ name, className = "" }) {
  const Icon = (techMap[name] ?? [LuCode])[0];
  return <Icon aria-hidden="true" className={className} />;
}

export default TechIcon;

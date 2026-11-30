import { LuCode, LuSmartphone, LuCpu, LuBrainCircuit, LuChartNoAxesCombined } from "react-icons/lu";

const map = {
  web: LuCode,
  mobile: LuSmartphone,
  iot: LuCpu,
  ai: LuBrainCircuit,
  data: LuChartNoAxesCombined,
};

function ServiceIcon({ name, className = "" }) {
  const Icon = map[name] ?? LuCode;
  return <Icon aria-hidden="true" className={className} />;
}

export default ServiceIcon;

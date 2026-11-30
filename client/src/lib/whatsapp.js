import { company } from "../data/site";

/* wa.me chat link with a pre-filled message */
export const whatsappUrl = (text = company.whatsappMessage) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

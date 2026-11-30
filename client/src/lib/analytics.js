import { getConsent, onConsent } from "./consent";

/*
  Google Analytics 4. Does nothing until both are true:
  - VITE_GA_ID is set in client/.env (looks like G-XXXXXXXXXX)
  - the visitor chose "Accept all" in the cookie banner
*/
const GA_ID = import.meta.env.VITE_GA_ID;
let loaded = false;

function load() {
  if (loaded || !GA_ID || typeof document === "undefined") return;
  loaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false, anonymize_ip: true });
}

export function initAnalytics() {
  if (getConsent() === "all") load();
  return onConsent((v) => v === "all" && load());
}

export function trackPage(path) {
  if (!loaded || !window.gtag) return;
  window.gtag("event", "page_view", { page_path: path, page_location: window.location.href, page_title: document.title });
}

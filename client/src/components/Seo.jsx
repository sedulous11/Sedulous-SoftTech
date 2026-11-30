import { useLocation } from "react-router-dom";
import { company } from "../data/site";

/*
  Per-page SEO. React 19 hoists <title>, <meta> and <link> rendered anywhere into <head>.
  Usage: <Seo title="About us" description="..." image="/photos/office.webp" />
*/
function Seo({ title, description, image = "/photos/hero-train.webp", noindex = false, jsonLd }) {
  const { pathname } = useLocation();
  const url = `${company.siteUrl}${pathname === "/" ? "" : pathname}`;
  const fullTitle = title ? `${title} | Sedulous SoftTech` : "Sedulous SoftTech — Software, IoT & AI Development Company in Noida";
  const desc =
    description ||
    "IIT-led software company in Noida building web platforms, mobile apps, IoT devices and AI for Indian Railways, PSUs and growing businesses.";
  const img = image.startsWith("http") ? image : `${company.siteUrl}${image}`;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Sedulous SoftTech" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </>
  );
}

export default Seo;

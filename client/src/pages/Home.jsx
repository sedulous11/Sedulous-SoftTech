import Hero from "../sections/home/Hero";
import ServiceRows from "../sections/home/ServiceRows";
import WhyChooseUs from "../sections/home/WhyChooseUs";
import ProjectFan from "../sections/home/ProjectFan";
import StatCards from "../sections/home/StatCards";
import ProductsAI from "../sections/home/ProductsAI";
import Industries from "../sections/home/Industries";
import LogoWall from "../sections/home/LogoWall";
import ProcessRows from "../sections/home/ProcessRows";
import TechStack from "../sections/home/TechStack";
import { TeamTeaser } from "../components/TeamGrid";
import BlogSection from "../sections/home/BlogSection";
import Faq from "../components/Faq";
import Seo from "../components/Seo";
import { company } from "../data/site";

/* Structured data so Google can show the business name, logo, address and phone */
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sedulous SoftTech",
  url: company.siteUrl,
  logo: `${company.siteUrl}/logo.png`,
  email: company.email,
  telephone: company.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: "D-25, Sector 7",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201301",
    addressCountry: "IN",
  },
  sameAs: Object.values(company.social).filter((u) => u && u !== "#"),
};

function Home() {
  return (
    <>
      <Seo description={"IIT-led software company in Noida building web platforms, mobile apps, IoT devices and AI for Indian Railways, PSUs and growing businesses."} image={"/photos/hero-train.webp"} jsonLd={orgJsonLd} />
      <Hero />
      <div className="relative">
        <ServiceRows />
        <WhyChooseUs />
        <ProjectFan />
        <StatCards />
        <ProductsAI />
        <Industries />
        <LogoWall />
        <ProcessRows />
        <TechStack />
        <TeamTeaser />
        <BlogSection />
        <Faq />
      </div>
    </>
  );
}

export default Home;

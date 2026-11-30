import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import ContactForm from "../../components/ContactForm";
import ContactInfo from "../../components/ContactInfo";
import ConsultFlow from "../../components/ConsultFlow";
import { Reveal } from "../../components/Reveal";
import { ContactRoute } from "../../components/art/LineArt";

function HomeContact() {
  return (
    <section className="border-t border-line bg-night-2 py-20 sm:py-24 lg:py-28">
      {/* phones: heading, form, then contact details; desktop: details sit under the heading */}
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-x-16 lg:gap-y-10">
        <div className="lg:col-start-1 lg:row-start-1">
          <SectionHeading kicker="Free consultation" title="We'd love to hear from you" intro="Share a few details and we'll reply within one working day." />
          <ContactRoute className="mt-8 max-w-[340px]" />
        </div>
        <div className="lg:col-start-1 lg:row-start-2">
          <ContactInfo />
        </div>
        <div className="space-y-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
          <ConsultFlow />
        </div>
      </Container>
    </section>
  );
}

export default HomeContact;

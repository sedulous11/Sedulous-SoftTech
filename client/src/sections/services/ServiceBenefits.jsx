import Container from "../../components/Container";
import SectionHeading from "../../components/SectionHeading";
import { IllustratedCard } from "../../components/CreativeCards";
import SwipeDeck from "../../components/SwipeDeck";
import { benefits } from "../../data/extra";

/* Service benefits: the outcomes clients get */
function ServiceBenefits() {
  return (
    <section className="border-y border-line bg-soft py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeading kicker="Service benefits" title="What changes after we deliver" />
        <SwipeDeck from="sm" grid="sm:grid-cols-2 sm:gap-5 lg:grid-cols-4" label="Service benefits" className="mt-10 sm:mt-14">
          {benefits.map((b) => (
            <IllustratedCard key={b.title} art={b.icon} title={b.title} text={b.text} />
          ))}
        </SwipeDeck>
      </Container>
    </section>
  );
}

export default ServiceBenefits;

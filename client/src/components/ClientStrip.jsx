import Container from "./Container";
import { clients } from "../data/site";

function ClientStrip({ title = "Trusted by public-sector and private organisations" }) {
  return (
    <section className="border-b border-line bg-white py-12">
      <Container>
        <p className="text-center text-[15px] font-medium text-muted">{title}</p>
        <ul className="mt-8 grid grid-cols-4 items-center gap-x-6 gap-y-8 sm:grid-cols-8">
          {clients.map((c) => (
            <li key={c.name} className="flex justify-center">
              <img
                src={c.logo}
                alt={c.name}
                title={c.name}
                loading="lazy"
                className="h-12 w-auto max-w-[96px] object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:h-14"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default ClientStrip;

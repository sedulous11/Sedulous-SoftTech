import Container from "../../components/Container";
import Counter from "../../components/Counter";
import { clients, stats } from "../../data/site";

function TrustBar() {
  return (
    <section className="relative pb-20 pt-6">
      <Container>
        <p className="text-center text-[15px] font-semibold text-slate">Trusted by public-sector and private organisations</p>
        <ul className="mt-8 grid grid-cols-4 items-center gap-x-6 gap-y-8 sm:grid-cols-8">
          {clients.map((c) => (
            <li key={c.name} className="flex justify-center">
              <img
                src={c.logo}
                alt={c.name}
                title={c.name}
                loading="lazy"
                className="h-12 w-auto max-w-[92px] object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:h-14"
              />
            </li>
          ))}
        </ul>

        <dl className="card mt-16 grid divide-y divide-line rounded-[28px] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-8 py-8 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-gradient text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl">
                <Counter value={s.value} />
              </dd>
              <dd className="mt-2 text-[15px] text-slate">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export default TrustBar;

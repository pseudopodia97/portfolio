import Run from "./Run";
import RunRow from "./RunRow";
import { ArrowDown } from "./Icons";
import { services } from "../content";

const Dot = () => <span className="block h-4 w-4 rounded-full bg-paper ring-4 ring-night" />;

/** What a team can hire Sarthak for: four rows on a rail, like the rest of the story. */
const Services = () => (
  <section id="services" aria-labelledby="services-title" className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-36">
    <h2 id="services-title" className="h2 max-w-[18ch]">
      Where I can help your team.
    </h2>
    <p className="mt-5 max-w-measure text-dim">Freelance, contract or full-time, on the parts of frontend work that slow teams down most.</p>

    <div className="mt-12 sm:mt-16">
      <Run tone="night" lead label="Services">
        {services.map((service, i) => (
          <RunRow key={service.title} id={`service-${i + 1}`} title={service.title} marker={<Dot />} compact>
            <p>{service.outcome}</p>
          </RunRow>
        ))}
      </Run>
    </div>

    <a href="#contact" className="link group inline-flex items-center gap-1.5 py-1 font-bold">
      Tell me what&apos;s slowing you down <ArrowDown className="transition-transform duration-200 group-hover:translate-y-0.5" />
    </a>
  </section>
);

export default Services;

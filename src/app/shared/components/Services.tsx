import { ArrowDown } from "./Icons";
import { services } from "../content";

/** What a team can hire Sarthak for. */
const Services = () => (
  <section id="services" aria-labelledby="services-title" className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-36">
    <h2 id="services-title" className="h2 max-w-[18ch]">
      Where I can help your team.
    </h2>
    <p className="mt-5 max-w-measure text-dim">Freelance, contract or full-time, on the parts of frontend work that slow teams down most.</p>

    <ul role="list" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service, i) => (
        <li key={service.title} className="flex flex-col rounded-3xl bg-night-raised p-6">
          <span aria-hidden="true" className="num text-xs text-chomp">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 font-display text-lg font-bold leading-[1.2] [text-wrap:balance]">{service.title}</h3>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-dim">{service.outcome}</p>
        </li>
      ))}
    </ul>

    <a href="#contact" className="link group mt-8 inline-flex items-center gap-1.5 py-1 font-bold">
      Tell me what&apos;s slowing you down <ArrowDown className="transition-transform duration-200 group-hover:translate-y-0.5" />
    </a>
  </section>
);

export default Services;

import Run from "./Run";
import RunRow from "./RunRow";
import { ArrowRight } from "./Icons";
import { alsoAtIluminr, bottlenecks, type Measure } from "../content";

const Ordinal = ({ n }: { n: number }) => (
  <span className="grid h-9 w-9 place-items-center rounded-full bg-night font-display text-sm font-bold text-chomp">{n}</span>
);

const Measures = ({ items }: { items: Measure[] }) => (
  <dl className="flex flex-wrap gap-x-8 gap-y-2 pt-1">
    {items.map((measure) => (
      <div key={measure.label} className="flex flex-wrap items-baseline gap-x-2">
        <dt className="text-sm text-dim">{measure.label}</dt>
        <dd className="font-bold tabular-nums">
          {measure.from && (
            <>
              {measure.from}
              <span className="sr-only"> down to </span>
              <ArrowRight className="mx-1.5" />
            </>
          )}
          {measure.to}
        </dd>
      </div>
    ))}
  </dl>
);

/** The yellow field arrives and leaves on a wide arc, never a straight edge. */
const Arc = ({ edge }: { edge: "top" | "bottom" }) => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 1440 120" preserveAspectRatio="none" className={`block h-[7vw] min-h-10 w-full fill-chomp ${edge === "top" ? "-mb-px" : "-mt-px"}`}>
    <path d={edge === "top" ? "M0 120Q720 -110 1440 120Z" : "M0 0Q720 230 1440 0Z"} />
  </svg>
);

/** iluminr: one bottleneck after another, in the order they showed up. */
const Iluminr = () => (
  <section id="work" aria-labelledby="work-title" className="mt-20 sm:mt-28">
    <Arc edge="top" />
    <div className="on-chomp bg-chomp text-night">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
        <h2 id="work-title" className="h2 max-w-[19ch]">
          At iluminr, the bottleneck kept moving. I followed it.
        </h2>
        <p className="mt-6 max-w-measure text-lg leading-relaxed">
          iluminr is a crisis-management SaaS platform with 50,000+ users across Australia, the US and the EU, built by a small team split between Sydney and India. I work on it in Angular, React and Next.js, with Nest.js and Node.js behind it and AWS underneath.
        </p>
        <p className="mt-3 text-sm text-dim">
          Senior Frontend Developer · Remote (Sydney, AU) · November 2024 – now
        </p>

        <div className="mt-14 sm:mt-20">
          <Run tone="chomp" lead label="The chain of bottlenecks at iluminr">
            {bottlenecks.map((b, i) => (
              <RunRow key={b.id} id={b.id} title={b.title} marker={<Ordinal n={i + 1} />}>
                <p>{b.body}</p>
                {b.measures && <Measures items={b.measures} />}
              </RunRow>
            ))}
          </Run>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-10 lg:pl-[4.5rem]">
          <h3 className="font-display text-xl font-bold leading-[1.2] sm:text-2xl lg:col-span-5">Also at iluminr</h3>
          <ul role="list" className="mt-5 max-w-measure space-y-4 lg:col-span-7 lg:mt-1">
            {alsoAtIluminr.map((item) => (
              <li key={item.text} className="relative space-y-2 pl-6">
                <span aria-hidden="true" className="absolute left-0 top-[0.62em] h-2 w-2 rounded-full bg-night" />
                <p>{item.text}</p>
                {item.measures && <Measures items={item.measures} />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    <Arc edge="bottom" />
  </section>
);

export default Iluminr;

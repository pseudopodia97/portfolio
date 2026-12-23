import { ArrowRight } from "./Icons";
import type { Measure } from "../content";

/** Before-and-after numbers, read aloud as "from, down to, to". */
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

export default Measures;

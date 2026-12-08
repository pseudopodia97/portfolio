import Tag from "./Tag";
import { toolkit } from "../content";

const Toolkit = () => (
  <section id="toolkit" aria-labelledby="toolkit-title" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
    <h2 id="toolkit-title" className="h2">
      Toolkit
    </h2>

    <dl className="mt-10">
      {toolkit.map((group, i) => (
        <div key={group.label} className={`grid gap-4 pb-8 lg:grid-cols-12 lg:gap-x-10 ${i > 0 ? "pellet-top pt-10" : ""}`}>
          <dt className="font-display font-bold lg:col-span-3 lg:pt-1">{group.label}</dt>
          <dd className="lg:col-span-9">
            <ul role="list" className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Toolkit;

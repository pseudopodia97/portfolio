import Run from "./Run";
import RunRow from "./RunRow";
import Tag from "./Tag";
import { Tone, toneBg } from "../content";

const Dot = ({ tone }: { tone: Tone }) => <span className={`block h-4 w-4 rounded-full ring-4 ring-night ${toneBg[tone]}`} />;

const Tags = ({ items }: { items: string[] }) => (
  <ul role="list" className="flex flex-wrap gap-2 pt-1">
    {items.map((item) => (
      <li key={item}>
        <Tag>{item}</Tag>
      </li>
    ))}
  </ul>
);

/** Everything before iluminr: the sketchbook and the first two jobs. */
const Story = () => (
  <section id="story" aria-labelledby="story-title" className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-36">
    <h2 id="story-title" className="h2 max-w-[16ch]">
      It started in a sketchbook.
    </h2>

    <div className="mt-12 sm:mt-16">
      <Run tone="night" lead label="Before iluminr">
        <RunRow
          id="sketchbook"
          sketched
          title="Sketching, then a camera, then posters"
          meta="College · before 2019"
          marker={<Dot tone="paper" />}
        >
          <p>
            I started out sketching. Sketching turned into photography, then poster design and Photoshop. I&apos;ve designed ever since: years later that turned into leading a rebrand and building a design system.
          </p>
        </RunRow>

        <RunRow
          id="ibm"
          title="IBM"
          titleClassName="text-spot-cyan"
          meta="Application Developer · Mumbai · June 2019 – April 2022"
          marker={<Dot tone="cyan" />}
        >
          <p>
            Mostly banking. I worked on projects for banking clients, including the Reserve Bank of India, one of them a major project that was inaugurated by the Prime Minister of India.
          </p>
          <Tags items={["Angular 8", "Java", "Spring Boot", "SQL", "CRM tooling"]} />
        </RunRow>

        <RunRow
          id="gojoko"
          title="Gojoko Technologies"
          titleClassName="text-spot-pink"
          meta="Senior Frontend Developer · Noida · May 2022 – October 2024"
          marker={<Dot tone="pink" />}
        >
          <p>
            An early-stage, UK-based fintech startup. I was the first frontend developer, built the frontend team, and took four products from requirements to delivery.
          </p>
          <p>
            I migrated apps from Angular 8 and Thymeleaf to Angular 15/16, React and Next.js, with Lighthouse scores of 90+, and built a shared component library with test-driven development. I also integrated Butter CMS and worked on SEO, because the product was customer-facing and had to be found. Along the way I worked with Salesforce LWC, some AWS and Figma.
          </p>
          <Tags items={["Angular 15/16", "React", "Next.js", "Component library", "TDD", "Lighthouse 90+", "Salesforce LWC", "Butter CMS", "SEO", "AWS", "Figma"]} />
        </RunRow>
      </Run>
    </div>
  </section>
);

export default Story;

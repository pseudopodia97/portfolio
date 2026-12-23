import Measures from "./Measures";
import { caseStudies } from "../content";

const steps = [
  { key: "problem", label: "Problem" },
  { key: "did", label: "What I did" },
  { key: "result", label: "Result" },
] as const;

/** Three short case studies: problem, what I did, result. */
const CaseStudies = () => (
  <section id="case-studies" aria-labelledby="case-studies-title" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
    <h2 id="case-studies-title" className="h2">
      Case studies
    </h2>
    <p className="mt-5 max-w-measure text-dim">Three problems I took from start to finish at iluminr.</p>

    <ul role="list" className="mt-12 grid gap-4 lg:grid-cols-3">
      {caseStudies.map((study) => (
        <li key={study.id}>
          <article aria-labelledby={`case-${study.id}`} className="flex h-full flex-col rounded-3xl bg-night-raised p-6 sm:p-8">
            <h3 id={`case-${study.id}`} className="font-display text-lg font-bold leading-[1.25] [text-wrap:balance] sm:text-xl">
              {study.title}
            </h3>
            <dl className="mt-6 space-y-4">
              {steps.map((step) => (
                <div key={step.key}>
                  <dt className={`num text-xs ${step.key === "result" ? "text-chomp" : "text-dim"}`}>{step.label}</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-relaxed">{study[step.key]}</dd>
                </div>
              ))}
            </dl>
            {study.measure && (
              <div className="mt-auto pt-6">
                <div className="pellet-top pt-5">
                  <Measures items={[study.measure]} />
                </div>
              </div>
            )}
          </article>
        </li>
      ))}
    </ul>
  </section>
);

export default CaseStudies;

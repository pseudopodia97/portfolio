import Run from "./Run";
import RunRow from "./RunRow";
import Measures from "./Measures";
import { caseStudies } from "../content";

const Dot = () => <span className="block h-4 w-4 rounded-full bg-paper ring-4 ring-night" />;

const steps = [
  { key: "problem", label: "Problem." },
  { key: "did", label: "What I did." },
  { key: "result", label: "Result." },
] as const;

/** Three short case studies on a rail: problem, what I did, result, then the measure. */
const CaseStudies = () => (
  <section id="case-studies" aria-labelledby="case-studies-title" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
    <h2 id="case-studies-title" className="h2">
      Case studies
    </h2>
    <p className="mt-5 max-w-measure text-dim">Three problems I took from start to finish at iluminr.</p>

    <div className="mt-12 sm:mt-16">
      <Run tone="night" lead label="Case studies">
        {caseStudies.map((study) => (
          <RunRow key={study.id} id={`case-${study.id}`} title={study.title} marker={<Dot />}>
            {steps.map((step) => (
              <p key={step.key}>
                <strong>{step.label}</strong> {study[step.key]}
              </p>
            ))}
            <Measures items={[study.measure]} />
          </RunRow>
        ))}
      </Run>
    </div>
  </section>
);

export default CaseStudies;

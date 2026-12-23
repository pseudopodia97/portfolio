import Link from "next/link";
import StatusLine from "./StatusLine";
import Tag from "./Tag";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { AGENSI_URL, GITHUB, POWERUPS, SHOW_PROJECTS_PAGE } from "../content";

const nudge = "transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

const OutLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link group inline-flex items-center gap-1.5 py-1 font-bold">
    {children} <ArrowUpRight className={nudge} />
    <span className="sr-only">(opens in a new tab)</span>
  </a>
);

const skills = [
  { name: "context-aware-code-review", line: "Learns the codebase and what the change is for, follows the feature through the app, then reviews the diff. Posts to GitHub or GitLab." },
  { name: "investigate-bug", line: "Reproduces a reported bug in the dev app, traces it to the line that causes it, and writes a failing test and the fix, with approval before any change." },
];

/** Convrt first, as a product in production, then the open-source work. */
const OpenSource = () => (
  <section id="side" aria-labelledby="side-title" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
    <h2 id="side-title" className="h2">
      Products and open source
    </h2>

    <article aria-labelledby="convrt-title" className="mt-12 rounded-3xl border border-chomp/40 bg-night-raised p-6 sm:p-10 lg:grid lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-5">
        <p className="num inline-flex items-center gap-2 text-xs text-spot-green">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-spot-green" />
          Live in production
        </p>
        <h3 id="convrt-title" className="mt-4 font-display text-3xl font-black leading-none tracking-[-0.02em] sm:text-5xl">
          Convrt
        </h3>
      </div>
      <div className="mt-5 space-y-5 lg:col-span-7 lg:mt-0">
        <p className="text-lg leading-relaxed">
          A full, production-grade CRM. My part: building it on React and Supabase, email through Resend, monitoring with Better Stack, hosting on Cloudflare, plus the design, the requirements, and replies that an LLM drafts from a lead&apos;s latest message.
        </p>
        <ul role="list" className="flex flex-wrap gap-2">
          {["React", "Supabase", "Resend", "Better Stack", "Cloudflare", "LLM-drafted replies", "Product design"].map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <OutLink href="https://convrt.in/">Visit convrt.in</OutLink>
      </div>
    </article>

    <h3 className="mt-16 font-display text-xl font-bold leading-[1.2] sm:text-2xl">Open source</h3>
    <div className="mt-8 grid gap-16 lg:grid-cols-2 lg:gap-x-16">
      <article aria-labelledby="powerups-title">
        <h4 id="powerups-title" className="font-display text-lg font-bold leading-[1.2] sm:text-xl">
          Powerups
        </h4>
        <p className="mt-3 max-w-measure">Claude Code skills that learn the codebase before they act. Free on GitHub and on Agensi.</p>
        <ul role="list" className="mt-5 space-y-4">
          {skills.map((skill) => (
            <li key={skill.name} className="max-w-measure">
              <p className="num text-xs text-chomp">{skill.name}</p>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-dim">{skill.line}</p>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-x-6">
          <OutLink href={POWERUPS}>Source on GitHub</OutLink>
          {AGENSI_URL && <OutLink href={AGENSI_URL}>Listed on Agensi</OutLink>}
        </div>
      </article>

      <article aria-labelledby="status-line-title">
        <h4 id="status-line-title" className="font-display text-lg font-bold leading-[1.2] sm:text-xl">
          A status line that eats its context
        </h4>
        <p className="mt-3 max-w-measure">
          The chomper on this page started here: a status line for Claude Code that I wrote in Python. It eats along a row of pellets as the session&apos;s context fills up, next to readouts for git, time and cost.
        </p>
        <div className="mt-6">
          <StatusLine />
        </div>
        <div className="mt-5">
          <OutLink href={`${GITHUB}/claude-chomper`}>Source on GitHub</OutLink>
        </div>
      </article>
    </div>

    {SHOW_PROJECTS_PAGE && (
      <Link href="/projects" className="group mt-14 inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-bold transition-colors duration-200 hover:border-paper">
        See all projects <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    )}
  </section>
);

export default OpenSource;

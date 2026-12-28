import Link from "next/link";
import Run from "./Run";
import RunRow from "./RunRow";
import StatusLine from "./StatusLine";
import Tag from "./Tag";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { AGENSI_URL, GITHUB, POWERUPS, SHOW_PROJECTS_PAGE } from "../content";

const Dot = () => <span className="block h-4 w-4 rounded-full bg-paper ring-4 ring-night" />;

const nudge = "transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

const OutLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link group inline-flex items-center gap-1.5 py-1 font-bold">
    {children} <ArrowUpRight className={nudge} />
    <span className="sr-only">(opens in a new tab)</span>
  </a>
);

const convrtTags = ["React", "Supabase", "Resend", "Better Stack", "Cloudflare", "LLM-drafted replies", "Product design"];

/** Convrt first, as a product in production, then the open-source work, all on one rail. */
const OpenSource = () => (
  <section id="side" aria-labelledby="side-title" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
    <h2 id="side-title" className="h2">
      Products and open source
    </h2>

    <div className="mt-12 sm:mt-16">
      <Run tone="night" lead label="Products and open source">
        <RunRow id="convrt" title="Convrt, a CRM in production" meta="Side project · live at convrt.in" marker={<Dot />}>
          <p>
            A full, production-grade CRM. My part: building it on React and Supabase, email through Resend, monitoring with Better Stack, hosting on Cloudflare, plus the design, the requirements, and replies that an LLM drafts from a lead&apos;s latest message.
          </p>
          <ul role="list" className="flex flex-wrap gap-2 pt-1">
            {convrtTags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
          <OutLink href="https://convrt.in/">Visit convrt.in</OutLink>
        </RunRow>

        <RunRow id="powerups" title="Powerups" meta="Open source · Claude Code skills" marker={<Dot />}>
          <p>Claude Code skills that learn the codebase before they act. Free on GitHub and on Agensi.</p>
          <p>
            <strong className="[overflow-wrap:anywhere]">context-aware-code-review</strong> learns the codebase and what the change is for, follows the feature through the app, then reviews the diff. It posts to GitHub or GitLab.
          </p>
          <p>
            <strong>investigate-bug</strong> reproduces a reported bug in the dev app, traces it to the line that causes it, and writes a failing test and the fix, with approval before any change.
          </p>
          <div className="flex flex-wrap gap-x-6">
            <OutLink href={POWERUPS}>Source on GitHub</OutLink>
            {AGENSI_URL && <OutLink href={AGENSI_URL}>Listed on Agensi</OutLink>}
          </div>
        </RunRow>

        <RunRow id="status-line" title="A status line that eats its context" meta="Open source · Python, for Claude Code" marker={<Dot />}>
          <p>
            The chomper on this page started here: a status line for Claude Code that I wrote in Python. It eats along a row of pellets as the session&apos;s context fills up, next to readouts for git, time and cost.
          </p>
          <div className="pt-2">
            <StatusLine dense />
          </div>
          <OutLink href={`${GITHUB}/claude-chomper`}>Source on GitHub</OutLink>
        </RunRow>
      </Run>
    </div>

    {SHOW_PROJECTS_PAGE && (
      <Link href="/projects" className="group inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-bold transition-colors duration-200 hover:border-paper">
        See all projects <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    )}
  </section>
);

export default OpenSource;

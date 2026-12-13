import Link from "next/link";
import StatusLine from "./StatusLine";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { GITHUB, SHOW_PROJECTS_PAGE } from "../content";

const SideQuests = () => (
  <section id="side" aria-labelledby="side-title" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
    <h2 id="side-title" className="h2">
      Side quests
    </h2>

    <div className="mt-12 grid gap-16 lg:grid-cols-2 lg:gap-x-16">
      <article>
        <h3 className="font-display text-xl font-bold leading-[1.2] sm:text-2xl">A status line that eats its context</h3>
        <p className="mt-3 max-w-measure">
          The chomper on this page started here: a status line for Claude Code that I wrote in Python. It eats along a row of pellets as the session&apos;s context fills up, next to readouts for git, time and cost.
        </p>
        <div className="mt-6">
          <StatusLine />
        </div>
        <a href={`${GITHUB}/claude-chomper`} target="_blank" rel="noopener noreferrer" className="link group mt-5 inline-flex items-center gap-1.5 py-1 font-bold">
          View the source on GitHub <ArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </article>

      <article>
        <h3 className="font-display text-xl font-bold leading-[1.2] sm:text-2xl">Convrt</h3>
        <p className="mt-3 max-w-measure">
          A production CRM on React and Supabase. My part: the design, the requirements, and replies that an LLM drafts from a lead&apos;s latest message.
        </p>
        <a href="https://convrt.in/" target="_blank" rel="noopener noreferrer" className="link group mt-5 inline-flex items-center gap-1.5 py-1 font-bold">
          Visit convrt.in <ArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </article>
    </div>

    {SHOW_PROJECTS_PAGE && (
      <Link href="/projects" className="group mt-14 inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-bold transition-colors duration-200 hover:border-paper">
        See all projects <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    )}
  </section>
);

export default SideQuests;

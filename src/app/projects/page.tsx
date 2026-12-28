import type { Metadata } from "next";
import Link from "next/link";
import Chomper from "../shared/components/Chomper";
import Run from "../shared/components/Run";
import RunRow from "../shared/components/RunRow";
import StatusLine from "../shared/components/StatusLine";
import { ArrowLeft, ArrowUpRight } from "../shared/components/Icons";
import { AGENSI_URL, GITHUB, SHOW_PROJECTS_PAGE } from "../shared/content";

const title = "Projects | Sarthak Chitade";
const description = "Side projects by Sarthak Chitade: Powerups (Claude Code skills), a Claude Code status line, the Convrt CRM and this site.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  // Kept out of search results while the page is unlisted.
  robots: { index: SHOW_PROJECTS_PAGE, follow: true },
  // A page that sets its own cards has to name the share image again.
  openGraph: { type: "website", url: "/projects", siteName: "Sarthak Chitade", title, description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Sarthak Chitade, frontend engineer" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

const ghost = "group inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-bold transition-colors duration-200 hover:border-paper";
const rowLink = "link group inline-flex items-center gap-1.5 py-1 font-bold";
const nudge = "transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

const Dot = () => <span className="block h-4 w-4 rounded-full bg-paper ring-4 ring-night" />;

// One pellet per project, in page order. Each pellet jumps to its row.
const pellets = [
  { id: "powerups", name: "Powerups" },
  { id: "status-line", name: "A status line that eats its context" },
  { id: "convrt", name: "Convrt" },
  { id: "this-site", name: "This site" },
];

export default function Projects() {

  return (
    <>
      <section aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 pt-8 sm:px-8 sm:pt-12">
        <h1 id="projects-title" className="h2 max-w-[18ch]">
          Everything I&apos;ve built on the side.
        </h1>
        <p className="mt-6 max-w-measure text-lg leading-relaxed">
          Things I&apos;ve made outside my day job, all of which I still work on.
        </p>

        {/* One pellet for every project on the page. Each one jumps to its project. */}
        <div className="chomp-on-hover mt-12 flex items-center gap-3 sm:mt-16 sm:gap-6">
          <Chomper className="h-24 w-24 shrink-0 text-chomp sm:h-36 sm:w-36 lg:h-44 lg:w-44" />
          <nav aria-label="Jump to a project" className="flex-1">
            <ul role="list" className="flex items-center justify-between">
              {pellets.map((pellet) => (
                <li key={pellet.id}>
                  <a href={`#${pellet.id}`} title={pellet.name} aria-label={pellet.name} className="group grid h-11 w-6 place-items-center rounded-full sm:w-11">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--pellet)] transition-colors duration-200 group-hover:bg-paper group-focus-visible:bg-paper sm:h-4 sm:w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section aria-labelledby="current-title" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
        <h2 id="current-title" className="h2">
          Current projects
        </h2>

        <div className="mt-12 sm:mt-16">
          <Run tone="night" lead label="Current projects">
            <RunRow id="powerups" title="Powerups" meta="Claude Code skills · Node.js" marker={<Dot />}>
              <p>
                Claude Code skills that learn the codebase before they act. There are two. The code review profiles the project, works out what the change is for, follows the feature through the app, and pins each finding to the step where it happens, with the fix and whether the problem was seen running or only read in the code. It can post the review to GitHub or GitLab.
              </p>
              <p>
                The bug investigator takes a report, a screenshot or a ticket and reproduces the bug in the dev app as a test account, capturing the network requests and errors with secrets removed. It traces that evidence back to the line that causes it, finds the same bug elsewhere, then writes a failing test and the fix. It stops twice for approval: before it changes any code, and before it commits.
              </p>
              <div className="flex flex-wrap gap-x-6">
                <a href={`${GITHUB}/powerups`} target="_blank" rel="noopener noreferrer" className={rowLink}>
                  View the source on GitHub <ArrowUpRight className={nudge} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                {AGENSI_URL && (
                  <a href={AGENSI_URL} target="_blank" rel="noopener noreferrer" className={rowLink}>
                    Free on Agensi <ArrowUpRight className={nudge} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </RunRow>

            <RunRow id="status-line" title="A status line that eats its context" meta="Python · for Claude Code" marker={<Dot />}>
              <p>
                A status line for Claude Code, written in Python. A chomper eats along a row of pellets as the session&apos;s context fills up, next to readouts for git, time and cost, and a meter for how fast the session is burning through its context.
              </p>
              <p>It is where the chomper on this site comes from.</p>
              <div className="pt-2">
                <StatusLine dense />
              </div>
              <a href={`${GITHUB}/claude-chomper`} target="_blank" rel="noopener noreferrer" className={rowLink}>
                View the source on GitHub <ArrowUpRight className={nudge} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </RunRow>

            <RunRow id="convrt" title="Convrt" meta="React · Supabase · Resend · Better Stack · Cloudflare" marker={<Dot />}>
              <p>
                A full, production-grade CRM. My part: building it on React and Supabase, email through Resend, monitoring with Better Stack, hosting on Cloudflare, plus the design, the requirements, and replies that an LLM drafts from a lead&apos;s latest message.
              </p>
              <a href="https://convrt.in/" target="_blank" rel="noopener noreferrer" className={rowLink}>
                Visit convrt.in <ArrowUpRight className={nudge} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </RunRow>

            <RunRow id="this-site" title="This site" meta="Next.js · Tailwind CSS · Framer Motion" marker={<Dot />}>
              <p>
                The portfolio you are reading: one track, one chomper, and my story in the order it happened. Every animation has a still version for visitors who prefer reduced motion.
              </p>
              <a href={`${GITHUB}/portfolio`} target="_blank" rel="noopener noreferrer" className={rowLink}>
                View the source on GitHub <ArrowUpRight className={nudge} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </RunRow>
          </Run>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl flex-wrap gap-3 px-5 pt-14 sm:px-8">
        <Link href="/#side" className={ghost}>
          <ArrowLeft className="transition-transform duration-200 group-hover:-translate-x-0.5" /> Back to the story
        </Link>
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={ghost}>
          My GitHub profile <ArrowUpRight className={nudge} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </>
  );
}

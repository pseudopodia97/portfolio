import type { Metadata } from "next";
import Link from "next/link";
import Chomper from "../shared/components/Chomper";
import Run from "../shared/components/Run";
import RunRow from "../shared/components/RunRow";
import StatusLine from "../shared/components/StatusLine";
import { ArrowLeft, ArrowUpRight } from "../shared/components/Icons";
import { GITHUB, SHOW_PROJECTS_PAGE, repoNotes, repoShownAbove } from "../shared/content";
import { getRepos } from "../shared/github";

const title = "Projects | Sarthak Chitade";
const description = "Side projects by Sarthak Chitade: Powerups (Claude Code skills), a Claude Code status line, the Convrt CRM, this site, and his public repositories on GitHub.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  // Kept out of search results while the page is unlisted.
  robots: { index: SHOW_PROJECTS_PAGE, follow: true },
  openGraph: { type: "website", url: "/projects", title, description, images: [{ url: "/Profile_photo.jpg", alt: "Sarthak Chitade" }] },
  twitter: { card: "summary", title, description, images: ["/Profile_photo.jpg"] },
};

const ghost = "group inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-bold transition-colors duration-200 hover:border-paper";
const rowLink = "link group inline-flex items-center gap-1.5 py-1 font-bold";
const nudge = "transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

const Dot = () => <span className="block h-4 w-4 rounded-full bg-paper ring-4 ring-night" />;

/** The four projects Sarthak still works on. Everything else on the page comes from GitHub. */
const CURRENT = 4;

export default async function Projects() {
  const repos = await getRepos();
  const earlier = repos.filter((repo) => !repoShownAbove.includes(repo.name));
  const repoId = (name: string) => `repo-${name.toLowerCase()}`;
  // One pellet per project, in page order. Each pellet jumps to its row.
  const pellets = [
    { id: "powerups", name: "Powerups" },
    { id: "status-line", name: "A status line that eats its context" },
    { id: "convrt", name: "Convrt" },
    { id: "this-site", name: "This site" },
    ...earlier.map((repo) => ({ id: repoId(repo.name), name: repo.name })),
  ];

  return (
    <>
      <section aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 pt-8 sm:px-8 sm:pt-12">
        <h1 id="projects-title" className="h2 max-w-[18ch]">
          Everything I&apos;ve built on the side.
        </h1>
        <p className="mt-6 max-w-measure text-lg leading-relaxed">
          Things I&apos;ve made outside my day job: {CURRENT} I still work on
          {earlier.length > 0 && <>, and {earlier.length} older repositories listed straight from my public GitHub</>}.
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
                Claude Code skills that learn the codebase before they act. The first is a code review: it profiles the project, works out what the change is for, follows the feature through the app, and pins each finding to the step where it happens, with the fix and whether the problem was seen running or only read in the code. It can post the review to GitHub or GitLab.
              </p>
              <p>Next is a bug investigator that reproduces a bug in a real browser, traces it to the root cause and proposes a tested fix.</p>
              <a href={`${GITHUB}/powerups`} target="_blank" rel="noopener noreferrer" className={rowLink}>
                View the source on GitHub <ArrowUpRight className={nudge} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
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

            <RunRow id="convrt" title="Convrt" meta="React · Supabase · LLM-drafted replies" marker={<Dot />}>
              <p>
                A production CRM on React and Supabase. My part: the design, the requirements, and replies that an LLM drafts from a lead&apos;s latest message.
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

      {earlier.length > 0 && (
        <section aria-labelledby="earlier-title" className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-16">
          <h2 id="earlier-title" className="h2">
            Earlier, on GitHub
          </h2>
          <p className="mt-5 max-w-measure text-dim">
            Older public repositories, most recently updated first. This list is read from my GitHub profile, so new repositories appear here on their own.
          </p>

          <div className="mt-12 sm:mt-16">
            <Run tone="night" lead label="Earlier repositories on GitHub">
              {earlier.map((repo) => {
                const note = repo.description ?? repoNotes[repo.name];
                const meta = [repo.language, `last updated ${new Date(repo.pushedAt).getUTCFullYear()}`].filter(Boolean).join(" · ");
                return (
                  <RunRow key={repo.name} id={repoId(repo.name)} compact title={repo.name} meta={meta} marker={<Dot />}>
                    {note && <p>{note}</p>}
                    <a href={repo.url} target="_blank" rel="noopener noreferrer" className={rowLink}>
                      View on GitHub <ArrowUpRight className={nudge} />
                      <span className="sr-only">
                        ({repo.name}, opens in a new tab)
                      </span>
                    </a>
                  </RunRow>
                );
              })}
            </Run>
          </div>
        </section>
      )}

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

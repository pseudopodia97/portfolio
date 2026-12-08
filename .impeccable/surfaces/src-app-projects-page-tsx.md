---
version: 1
slug: "src-app-projects-page-tsx"
primary_target: "src/app/projects/page.tsx"
related_targets: []
---

# Projects page (`/projects`)

Scope: one page listing every side project. Visitor mode: Experience. It sits inside the world recorded in DESIGN.md and changes none of it.

Audience and job: a hiring manager or panel engineer who clicked "See all projects" from Side quests on the home page and wants to see what Sarthak builds outside work. Action: open a project, his GitHub profile, or go back to the story. Content: three current projects written by hand (status line, Convrt, this site), then his own public GitHub repositories, read at build time and refreshed at most once a day, with a saved snapshot as the fallback. Constraints: no invented descriptions (a repository with no description on GitHub shows none, unless its README says what it is); forks are left out; Convrt is described only by his own part.

Memorable moment: the chomper at its largest size on the site, facing a row with exactly one pellet per project on the page.

## Direction contract

THESIS: The side track. The same rail and chomper as the story, with one row per project, current work first and older GitHub repositories after it. It refuses the grid of repository cards with star counts and language dots.

OWN-WORLD: Unchanged from DESIGN.md: night ground, paper type, chomper yellow for the chomper and its eaten line, pellet rails, discs and pills. No spot inks, because no career stop appears here.

STORY: The visitor sees how many projects there are, reads the three that matter in a minute, and can scan the older repositories without being told they are more than they are.

FIRST VIEWPORT: The page title in the headline size, one sentence with the two counts, then the large chomper and its row of pellets across the full column. "Current projects" starts below it.

FORM: a run of rows, the form the home page already uses. seed: none (pinned) "create the new page ... which will list all my projects or my work from github, like side quest we can give one option to see all and which will take to the new page".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- The page is unlisted for now (`SHOW_PROJECTS_PAGE` in `src/app/shared/content.ts` is false): no link from the home page, not in the sitemap, not indexed. Sarthak will switch it on when GitHub has stronger projects.

- The independent finish review has not been run on this page; it reuses components that review covered.
- The status line's source is not public, so that row has no link.
- Six of the seven public repositories have no description on GitHub.

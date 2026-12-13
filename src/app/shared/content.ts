export const EMAIL = "chitadesarthak@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/sarthakchitade";
export const RESUME = "/resume"; // redirects to the Drive file, see next.config.mjs
export const GITHUB_USER = "pseudopodia97";
export const GITHUB = `https://github.com/${GITHUB_USER}`;

/**
 * The projects page (/projects) is built but unlisted until there are stronger projects on GitHub.
 * Set this to true to show the "See all projects" button under Side quests, add the page to the
 * sitemap and let search engines index it.
 */
export const SHOW_PROJECTS_PAGE = false;

export type Tone = "paper" | "cyan" | "pink" | "green";

export const toneFill: Record<Tone, string> = {
  paper: "fill-paper",
  cyan: "fill-spot-cyan",
  pink: "fill-spot-pink",
  green: "fill-spot-green",
};

export const toneBg: Record<Tone, string> = {
  paper: "bg-paper",
  cyan: "bg-spot-cyan",
  pink: "bg-spot-pink",
  green: "bg-spot-green",
};

export const toneText: Record<Tone, string> = {
  paper: "text-paper",
  cyan: "text-spot-cyan",
  pink: "text-spot-pink",
  green: "text-spot-green",
};

export type Stop = {
  id: string;
  href: string;
  name: string;
  when: string;
  tone: Tone;
  blurb: string;
};

/** The four stops on the hero track. Employers and the sketchbook only. */
export const stops: Stop[] = [
  {
    id: "sketchbook",
    href: "#sketchbook",
    name: "Sketchbook",
    when: "before 2019",
    tone: "paper",
    blurb: "Before any code. Sketching in college turned into photography, then poster design and Photoshop.",
  },
  {
    id: "ibm",
    href: "#ibm",
    name: "IBM",
    when: "2019–2022",
    tone: "cyan",
    blurb: "Application developer in Mumbai. Banking projects for ICICI, Bank of Baroda and the Reserve Bank of India.",
  },
  {
    id: "gojoko",
    href: "#gojoko",
    name: "Gojoko",
    when: "2022–2024",
    tone: "pink",
    blurb: "Senior frontend developer in Noida, at an early-stage UK fintech startup. Angular, React, Next.js, Salesforce LWC and two migrations.",
  },
  {
    id: "iluminr",
    href: "#work",
    name: "iluminr",
    when: "2024–now",
    tone: "green",
    blurb: "Senior frontend developer, remote. I removed one delivery bottleneck after another: AI agents, code review, design tokens, testing and releases.",
  },
];

export type Measure = { label: string; from?: string; to: string };

export type Bottleneck = {
  id: string;
  title: string;
  body: string;
  measures?: Measure[];
};

/** The iluminr chain, in the order it happened. Each fix exposed the next one. */
export const bottlenecks: Bottleneck[] = [
  {
    id: "ai-skills",
    title: "Writing code was the slow part.",
    body: "I built AI skills and agents for the team, wrote context files for the app and every module, and set up a spec-driven workflow: every ticket carries an intent spec, and every merge request ships with tests. Code started arriving faster than we could review it.",
  },
  {
    id: "review-agent",
    title: "Then review was the queue.",
    body: "So I built a review agent. It is hosted in the cloud, runs on a schedule, and reviews merge requests on its own against rules learned from past review comments and production escapes. Simple findings get fixed automatically.",
    measures: [
      { label: "rules learned from", to: "1,200+ review comments" },
      { label: "runs", to: "twice a day" },
    ],
  },
  {
    id: "design-system",
    title: "Then the agents drifted off-brand.",
    body: "I led a rebrand of the main app, the login app and the website, and built a design system with tokenized colours and themes. With tokens to build from, the agents stopped drifting from the brand, and prototyping a feature took about half the time.",
  },
  {
    id: "testing",
    title: "Then testing couldn't keep up.",
    body: "I built an end-to-end pipeline in Playwright. It drives the app in a real browser against the real dev APIs, not mock data, with daily sanity runs that alert the team.",
    measures: [
      { label: "post-release run", from: "2 h", to: "20 min" },
      { label: "weekly regression", from: "3 h", to: "under 1 h" },
    ],
  },
  {
    id: "observability",
    title: "Then we needed eyes on production.",
    body: "With features shipping this fast, I added observability with Grafana Faro: uptime checks on each environment, live Lighthouse metrics, and correlation IDs that tie a frontend error to its backend request.",
  },
  {
    id: "feature-flags",
    title: "Then three regions had to ship without colliding.",
    body: "The product runs in the EU, Australia and the US. I brought in feature flags with Unleash, so a feature rolls out by client, by region or by user, and deliveries for different clients don't collide.",
  },
  {
    id: "security",
    title: "Then security had to be closed out.",
    body: "I led the remediation of every critical pen-test finding: content security policy, token handling and auth hardening.",
  },
  {
    id: "assistant",
    title: "Last, my own mornings.",
    body: "I built a personal assistant agent that briefs me before I start: what I've been working on, the action items on me, the follow-ups I owe, what to do first, and where my milestones stand.",
  },
];

export const alsoAtIluminr: { text: string; measures?: Measure[] }[] = [
  {
    text: "Cut the main app's initial bundle by 57%, with per-chunk budgets that fail the build before a regression ships.",
    measures: [{ label: "initial bundle", from: "19.5 MB", to: "8.3 MB" }],
  },
  { text: "Built the Next.js learner app from scratch, with streaming AI feedback and video responses, and took it to production." },
  { text: "Set up the GitLab CI/CD pipelines the whole company deploys through." },
  { text: "Own the sprint release across three regions, including hotfixes and client-facing root-cause analyses." },
];

export const toolkit: { label: string; items: string[] }[] = [
  { label: "Frontend", items: ["React", "Next.js", "Angular (8 to 17)", "TypeScript", "JavaScript", "Micro-frontends", "Tailwind CSS", "RxJS", "Accessibility (WCAG)"] },
  { label: "AI and tooling", items: ["AI agents", "Claude Code", "CLAUDE.md context", "Reusable AI skills", "Spec-driven development"] },
  { label: "Quality", items: ["Playwright", "Jest", "TDD", "Qase", "CI quality gates", "Grafana Faro", "Lighthouse"] },
  { label: "Delivery", items: ["AWS (S3, CloudFront, CDK)", "GitLab CI", "GitHub Actions", "Unleash", "Node.js", "Nest.js"] },
];

/** Notes for public repositories that have no description on GitHub. Each one is taken from the repository's own README. */
export const repoNotes: Record<string, string> = {
  Microservices: "A practice project to understand microservices: posts, comments, moderation and query services around an event bus.",
};

/** Repositories already shown as a current project, so they are not listed twice. */
export const repoShownAbove = ["portfolio", "powerups"];

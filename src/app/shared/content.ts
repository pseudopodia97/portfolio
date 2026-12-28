export const EMAIL = "chitadesarthak@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/sarthakchitade";
export const RESUME = "/resume"; // redirects to the Drive file, see next.config.mjs
export const GITHUB_USER = "pseudopodia97";
export const GITHUB = `https://github.com/${GITHUB_USER}`;
export const POWERUPS = `${GITHUB}/powerups`;
/** Powerups on the Agensi marketplace. Leave empty to hide the link. */
export const AGENSI_URL = "https://www.agensi.io/creators/sarthak-chitade";

/** Opens a new email to Sarthak with the subject filled in. */
export const HIRE_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry")}`;

/**
 * Shows the projects page (/projects): the "See all projects" button under Side quests, the sitemap
 * entry and search indexing. Set it to false to unlist the page again.
 */
export const SHOW_PROJECTS_PAGE = true;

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
    blurb: "Application developer in Mumbai. Banking projects, including the Reserve Bank of India.",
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
    when: "2024–2026",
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
    body: "So I built a review agent that knew the whole product, not just the diff. It ran in the cloud on a schedule and reviewed merge requests on its own, against rules learned from past review comments and production escapes. It replaced CodeRabbit, and simple findings got fixed automatically.",
    measures: [
      { label: "rules learned from", to: "1,200+ review comments" },
      { label: "ran", to: "3x a day for the Sydney team" },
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
    body: "I moved our end-to-end tests from Protractor to Playwright. The new pipeline drove the app in a real browser against the real dev APIs, not mock data, with daily sanity runs that alerted the team.",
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
    body: "The product runs in the EU, Australia and the US. I brought in feature flags with Unleash, so a feature could roll out by client, by region or by role, and deliveries for different clients didn't collide.",
  },
  {
    id: "security",
    title: "Then security had to be closed out.",
    body: "I led the remediation of every critical pen-test finding: content security policy, token handling and auth hardening.",
  },
  {
    id: "assistant",
    title: "Last, my own mornings.",
    body: "I built a personal assistant agent that briefed me before I started: what I'd been working on, the action items on me, the follow-ups I owed, what to do first, and where my milestones stood.",
  },
];

export const alsoAtIluminr: { text: string; measures?: Measure[] }[] = [
  {
    text: "Cut the main app's initial bundle by 57%, with per-chunk budgets that fail the build before a regression ships.",
    measures: [{ label: "initial bundle", from: "19.5 MB", to: "8.3 MB" }],
  },
  { text: "Built the Next.js learner app from scratch, with streaming AI feedback and video responses, and took it to production." },
  { text: "Set up the GitLab CI/CD pipelines the whole company deployed through." },
  { text: "Owned the sprint release across three regions, including hotfixes and client-facing root-cause analyses." },
];

export const toolkit: { label: string; items: string[] }[] = [
  { label: "Frontend", items: ["React", "Next.js", "Angular (8 to 17)", "TypeScript", "JavaScript", "Micro-frontends", "Tailwind CSS", "RxJS", "Accessibility (WCAG)"] },
  { label: "AI and tooling", items: ["AI agents", "Claude Code", "CLAUDE.md context", "Reusable AI skills", "Spec-driven development"] },
  { label: "Quality", items: ["Playwright", "Jest", "TDD", "Qase", "CI quality gates", "Grafana Faro", "Better Stack", "Lighthouse"] },
  { label: "Delivery", items: ["AWS (S3, CloudFront, CDK)", "GitLab CI", "GitHub Actions", "Cloudflare", "Unleash", "Node.js", "Nest.js", "Supabase", "Resend"] },
];

export type Service = { title: string; outcome: string };

/** What a team can hire Sarthak for. One line each, on the outcome. */
export const services: Service[] = [
  {
    title: "AI for engineering teams",
    outcome: "Claude Code skills and agents, plus AI code review and QA agents with guardrails: dev only, read-only access to tickets, and a person approves every merge.",
  },
  {
    title: "Angular upgrades and migrations",
    outcome: "Old Angular to modern Angular, or an Angular shell with React micro-frontends. I've shipped both to production.",
  },
  {
    title: "Frontend performance",
    outcome: "Smaller bundles, better Core Web Vitals, and CI performance budgets that fail the build before a regression ships.",
  },
  {
    title: "Design systems",
    outcome: "Tokens, component libraries and AI-ready conventions, so people and agents both build on brand.",
  },
];

export type CaseStudy = { id: string; title: string; problem: string; did: string; result: string; measure: Measure };

/** Three short case studies from iluminr. Only numbers Sarthak has published. */
export const caseStudies: CaseStudy[] = [
  {
    id: "bundle",
    title: "Cutting the bundle 57% with budgets that fail the build",
    problem: "An Angular shell with React micro-frontends, used by 50,000+ people, loaded a 19.5 MB initial bundle.",
    did: "Cut the initial bundle down, then added per-chunk budgets to CI, so a build fails before a regression can ship.",
    result: "The initial bundle went from 19.5 MB to 8.3 MB, and it can't quietly grow back.",
    measure: { label: "initial bundle", from: "19.5 MB", to: "8.3 MB" },
  },
  {
    id: "playwright",
    title: "From 2-hour manual testing to 20 minutes with Playwright",
    problem: "Testing after each release took two hours, and the old Protractor suite couldn't keep up with how fast features shipped.",
    did: "Moved end-to-end testing from Protractor to Playwright, running in a real browser against the real dev APIs.",
    result: "Post-release testing dropped from two hours to 20 minutes.",
    measure: { label: "post-release run", from: "2 h", to: "20 min" },
  },
  {
    id: "reviewer",
    title: "An AI code reviewer that understands the product, not just the diff",
    problem: "Code arrived faster than people could review it, and a diff-only review tool didn't know what the product was meant to do.",
    did: "Built an AI code review agent with the full product as context, and rules learned from 1,200+ past review comments.",
    result: "It replaced CodeRabbit and ran three times a day for the Sydney team.",
    measure: { label: "review runs, on its own schedule", to: "3x a day" },
  },
];

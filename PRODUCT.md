# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers and recruiters filling senior and lead frontend roles (India or remote). They arrive
from a resume link or LinkedIn, usually on a laptop, sometimes on a phone, and give the page under a
minute before deciding whether to read on. A second reader is the engineer on the interview panel who
wants to see how Sarthak thinks, not only what he used.

Since 2026-12-21 the site also serves freelance and contract clients: engineering leads and founders
who want help with AI for their dev team, Angular upgrades and migrations, frontend performance or a
design system. They look for the services, a few case studies with results, and a quick way to email.

## Product Purpose

Sarthak Chitade's personal portfolio. It replaces a page that reads like a resume with one that tells
his story: someone skimming understands who he is in under a minute, and someone curious can follow
the whole chain of what he actually did. Success is a reader who stops on the first screen, reads
further than they planned, and gets in touch.

## Positioning

A frontend engineer who started as a sketcher and designer, and who now removes delivery bottlenecks
one after another: each fix exposed the next constraint, and he followed it (AI skills, then code
review, then design tokens, then testing, then observability, then releases). The chain is the claim;
a list of tools is not.

## Operating Context

- Two pages: the story (`/`) and all side projects (`/projects`), plus an in-world 404 page. The share
  card (`opengraph-image.tsx`) and home-screen icon are drawn in code from the chomper and the name
  lockup; the fonts they need live in `src/app/fonts`. Next.js 14 app router, Tailwind,
  TypeScript, static output on Vercel. `/projects` lists only his current projects; older GitHub
  repositories are deliberately not shown.
- Linked from his resume PDF, LinkedIn and email signature. The resume itself is served at `/resume`,
  which redirects to a file in Google Drive; the old `/Sarthak-Chitade-Resume.pdf` path redirects there too.
- A separate branch (`redesign/portfolio-book`) holds a draft plan for per-project chapter pages and a
  writing section; this record applies to both.

## Capabilities and Constraints

- Contact is by email (a "Hire me / Book a call" mailto with the subject "Project enquiry", plus a copy
  button), LinkedIn and resume download. No forms, no backend.
- Availability (2026-12-21): available now for freelance, contract or full-time; remote, hybrid in Pune,
  or relocation with visa sponsorship.
- Nothing private from iluminr may appear: no product screenshots, code, client names, real review
  comments, incidents or internal URLs. Diagrams are redrawn and generic.
- No invented facts or numbers. Anything not supplied by Sarthak or already on his site is shown as a
  placeholder in drafts and never ships.
- Convrt is a side project, never shown as an employer or a career stop. It is described only by his
  own part: the build on React and Supabase, email through Resend, monitoring with Better Stack,
  hosting on Cloudflare, design, requirements and LLM-drafted replies (expanded 2026-12-21).
- IBM's banking clients: only the Reserve Bank of India is named (Sarthak, 2026-12-21). ICICI and Bank
  of Baroda were removed from the site.

## Brand Commitments

- Name: Sarthak Chitade. Email: chitadesarthak@gmail.com. Domain: sarthakchitade.in.
- An original "chomper" character, taken from the Pac-Man style context meter in his own Claude Code
  status line. It is his own character, not Pac-Man: no ghosts, no maze, no borrowed artwork.
- Voice: plain, first person, specific. No hype words.

## Evidence on Hand

Career, in his words (2026-12-03):

- **Before code:** sketching in college, which turned into photography, poster design and Photoshop.
- **IBM, Mumbai, June 2019 to April 2022, Application Developer.** Mostly banking-sector projects:
  ICICI, Bank of Baroda and the Reserve Bank of India, including a major project inaugurated by the
  Prime Minister of India. Angular 8, Java, Spring Boot, SQL.
- **Gojoko Technologies, Noida, May 2022 to October 2024, Senior Frontend Developer.** Early-stage,
  UK-based fintech startup. Angular, React, Next.js, Salesforce LWC, some AWS, Figma. Integrated
  Butter CMS, did SEO for a customer-facing product, migrated an app from Thymeleaf to Angular and
  another from Angular 8 to Angular 15.
  Added 2026-12-21: first frontend developer, built the frontend team, took four products from
  requirements to delivery, migrated Angular 8/Thymeleaf to Angular 15/16, React and Next.js
  (Lighthouse 90+), shared component library, TDD.
- **iluminr, remote (Sydney, AU), November 2024 to December 2026, Senior Frontend Developer.** Angular, React
  and Next.js on the frontend; Nest.js and Node.js on the backend; AWS; GitLab CI/CD pipelines for the
  whole company. The chain, in order:
  1. Built AI skills and agents to speed up development.
  2. Code review became the bottleneck, so he built a cloud-hosted review agent that runs on a
     schedule and reviews against a rule set (rules learned from 1,200+ past review comments).
  3. Rebranded the whole application and built a tokenized design system, which kept AI agents on
     brand and sped up development.
  4. Testing became the bottleneck, so he built an end-to-end Playwright pipeline that runs in a real
     browser against real dev APIs (post-release runs from 2 hours to 20 minutes; weekly regression
     from 3 hours to under 1 hour).
  5. Added observability with Grafana Faro: environment uptime and live Lighthouse metrics.
  6. Added feature flags with Unleash to control rollouts per client, region and user across EU, AU
     and US.
  7. Led remediation of all critical pen-test findings.
  8. Wrote Claude Code skills for the team's agents, and a personal assistant agent that briefs him
     each morning on action items, follow-ups, first tasks and milestones.
- Claims carried over from the copy on his current live site: iluminr is a crisis-management SaaS
  platform built by a small team split between Sydney and India; the tokenized design system let AI
  agents prototype features in about half the time; the review agent ran 3x a day for the Sydney team (updated from twice a day,
  2026-12-21), replaced CodeRabbit, and had an
  auto-fixer for simple findings; the learner app, the release ownership and the pen-test scope (CSP,
  token handling, auth hardening).
- Numbers already public on his site: 7.5 years (since June 2019); 50,000+ users across AU, US and EU; initial bundle
  19.5 MB to 8.3 MB (57% smaller) with per-chunk CI budgets.
- Side projects: Powerups (github.com/pseudopodia97/powerups), Claude Code skills: a context-aware
  code review and a bug investigator (investigate-bug, shipped 2026-12-14); the Claude Code
  status line (github.com/pseudopodia97/claude-chomper); and Convrt (convrt.in), a production CRM on
  React and Supabase.
- Public GitHub (github.com/pseudopodia97), as of 2026-12-13: this portfolio, powerups and
  claude-chomper. The older unfinished repositories are being deleted and are not shown on the site.
- Assets: `public/Profile_photo.jpg`, the resume PDF, tool logos in `public/`.
- **Absent, and not to be fabricated:** testimonials, client logos, product screenshots, awards,
  open-source star counts, any metric not listed above.

## Product Principles

1. Skim first, depth on demand: the first screen and the section headings alone must tell the story.
2. Show the chain of reasoning (what broke next, and why he went after it), not a tool inventory.
3. Every claim traces to something Sarthak said or already published.
4. One bold moment; everything else stays calm enough to read.
5. The designer's eye should be visible in the page itself, since he no longer has design work to show.

## Accessibility & Inclusion

WCAG 2.1 AA: one `h1`, 4.5:1 text contrast, visible focus, skip link, full keyboard access, no
sideways scroll at 390px, and `prefers-reduced-motion` respected everywhere (no motion that carries
meaning without a static equivalent).

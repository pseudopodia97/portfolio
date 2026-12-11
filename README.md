<div align="center">

<img src="src/app/icon.svg" alt="The chomper, a yellow arcade character" width="72" height="72" />

# Sarthak Chitade

**A portfolio drawn as one arcade track that a chomper eats along.**

[![Live site](https://img.shields.io/badge/live-sarthakchitade.in-FFC531?style=for-the-badge&labelColor=0B0D12)](https://www.sarthakchitade.in)
[![Next.js](https://img.shields.io/badge/Next.js-14-F2EFE6?style=for-the-badge&logo=nextdotjs&logoColor=white&labelColor=0B0D12)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3FC1C9?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0B0D12)](https://www.typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-4CC38A?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=0B0D12)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/deployed_on-Vercel-FF6FA8?style=for-the-badge&logo=vercel&logoColor=white&labelColor=0B0D12)](https://vercel.com)

[Live site](https://www.sarthakchitade.in) · [Projects](https://www.sarthakchitade.in/projects) · [Resume](https://www.sarthakchitade.in/resume) · [LinkedIn](https://www.linkedin.com/in/sarthakchitade)

</div>

---

## What this is

The personal site of a frontend engineer who started as a sketcher and designer. It replaces a page that
reads like a resume with one that tells the story: what I did, and how each fix exposed the next
bottleneck. Someone skimming should know who I am in under a minute, and someone curious can follow the
whole chain.

The visual idea is a single arcade track. A small original character, the **chomper**, eats its way down
the page, one stop at a time. It comes from the context meter in my own Claude Code status line. It is not
Pac-Man: no ghosts, no maze, no borrowed artwork.

## Pages

| Route | What you get |
| --- | --- |
| `/` | The story: hero, career track, the work at my current company, side quests and the toolkit. |
| `/projects` | Every public side project, read from GitHub when the site builds. |
| `/resume` | Redirects to the current resume PDF (see [Updating the resume](#updating-the-resume)). |

## Stack

- **Framework:** Next.js 14 (App Router) with React 18 and TypeScript
- **Styling:** Tailwind CSS 3, with Sass for global styles
- **Motion:** Framer Motion, with reduced-motion respected
- **Type:** Unbounded (display), Atkinson Hyperlegible (body), Martian Mono (labels)
- **Hosting:** Vercel, static output

No backend and no forms. Contact is an email copy button, LinkedIn and a resume download.

## Run it locally

Needs Node 26 (see `engines` in `package.json`).

```bash
git clone git@github.com:pseudopodia97/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Create the production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## How it works

```
src/app
├── page.tsx                  the story, assembled from section components
├── layout.tsx                fonts, metadata, shell
├── projects/page.tsx         side projects, built from GitHub data
├── core/                     Header, Footer, ContentContainer
└── shared/
    ├── content.ts            email, LinkedIn, resume path, copy shared across the site
    ├── github.ts             fetches public repos, falls back to a snapshot
    ├── github-snapshot.json  saved repo list, used if GitHub is unreachable
    └── components/           Hero, CareerTrack, Chomper, StatusLine, Toolkit, ...
```

**Projects come from GitHub.** `/projects` reads my public, non-fork repositories when the site builds and
refreshes at most once a day (`revalidate: 86400`). If GitHub is down or rate-limiting, it uses
`github-snapshot.json` instead, so the page never breaks.

## Updating the resume

The resume is not stored in this repo's live path. `/resume` redirects to a file in Google Drive
(`next.config.mjs`), so a new resume goes live with no redeploy:

1. Open the file in Google Drive.
2. Right-click it, choose **Manage versions**, then **Upload new version**.

Do not delete and re-upload the file or make a copy. That creates a new file ID and breaks the link, and
the ID in `next.config.mjs` would need updating. The link must stay shared as **Anyone with the link**.
`public/Sarthak-Chitade-Resume.pdf` is only a fallback copy.

## Design

The design system lives in [`DESIGN.md`](DESIGN.md) and the product brief in [`PRODUCT.md`](PRODUCT.md).

| | Token | Hex |
| --- | --- | --- |
| 🟡 | `chomp` | `#FFC531` |
| 🔵 | `spot-cyan` | `#3FC1C9` |
| 🩷 | `spot-pink` | `#FF6FA8` |
| 🟢 | `spot-green` | `#4CC38A` |
| ⚫ | `night` | `#0B0D12` |
| ⚪ | `paper` | `#F2EFE6` |

## Contact

[chitadesarthak@gmail.com](mailto:chitadesarthak@gmail.com) · [LinkedIn](https://www.linkedin.com/in/sarthakchitade) · [GitHub](https://github.com/pseudopodia97)

<div align="center">
<sub>Built by Sarthak Chitade. The chomper is an original character.</sub>
</div>

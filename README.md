<div align="center">

<img src="src/app/icon.svg" alt="The chomper, a yellow arcade character" width="64" height="64" />

# Hi, I'm Sarthak.

### I'm a senior frontend engineer. I find whatever is slowing a team down and fix it, then go after the next thing.

Pune, India · working remotely with a team in Sydney

[![Portfolio](https://img.shields.io/badge/portfolio-sarthakchitade.in-FFC531?style=for-the-badge&labelColor=0B0D12)](https://www.sarthakchitade.in)
[![Resume](https://img.shields.io/badge/resume-download-F2EFE6?style=for-the-badge&labelColor=0B0D12)](https://www.sarthakchitade.in/resume)
[![LinkedIn](https://img.shields.io/badge/linkedin-sarthakchitade-3FC1C9?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=0B0D12)](https://www.linkedin.com/in/sarthakchitade)
[![Email](https://img.shields.io/badge/email-say_hi-FF6FA8?style=for-the-badge&logo=gmail&logoColor=white&labelColor=0B0D12)](mailto:chitadesarthak@gmail.com)

</div>

---

## The short version

I started out sketching, which turned into photography and poster design, and then into code. That's why
I care how a thing looks as much as how it works. Today I'm a frontend-heavy full-stack engineer with 7+
years of TypeScript across Angular, React and Next.js, plus Node.js and NestJS on the backend.

I like owning a feature end to end: the UI, the API behind it, the tests, and the pipeline that
ships it.

## The track so far

My career reads like one long arcade run. Each fix exposed the next bottleneck, and I followed it.

```
 ◖ ● ● ●  IBM · Mumbai                          2019 – 2022
          Application Developer. Banking-sector projects on Angular, Java and Spring Boot.

 ◖ ● ● ●  Gojoko Technologies · Noida           2022 – 2024
          Senior Frontend Developer at a UK fintech startup. Angular, React, Next.js.

 ◖ ● ● ●  iluminr · remote (Sydney)             2024 – now
          Senior Frontend Developer. A crisis-management SaaS used by 50,000+ people.
```

The last stop is where the chain gets interesting:

1. **AI skills and agents** to speed up development.
2. Code review became the bottleneck, so I built **a review agent** that runs on a schedule and learned its
   rules from 1,200+ past review comments.
3. **A full rebrand and a tokenized design system**, which kept AI agents on brand and let them prototype features in about half the time.
4. Testing became the bottleneck, so I moved it to **Playwright** in a real browser. Post-release runs went
   from 2 hours to 20 minutes.
5. **Observability** with Grafana Faro, then **feature flags** with Unleash to roll out per client and region.
6. **Cut the initial bundle by 57%** (19.5 MB to 8.3 MB), with per-chunk budgets that fail the build.
7. Led remediation of every critical **pen-test finding**.

The full story, with the thinking behind each step, is on the site.

## What I work with

![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonwebservices&logoColor=white)
![GitLab CI](https://img.shields.io/badge/GitLab_CI-FC6D26?style=flat-square&logo=gitlab&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=flat-square&logo=figma&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude_Code-D97757?style=flat-square&logo=anthropic&logoColor=white)

## Side quests

- **[Convrt](https://convrt.in)**: a production CRM on React and Supabase. I designed it, wrote the
  requirements and built the LLM-drafted replies.
- **This site**: an arcade track with a small original character, the chomper, eating its way down the page.
  It comes from the context meter in my own Claude Code status line. No ghosts, no maze, no borrowed artwork.
- More on [GitHub](https://github.com/pseudopodia97) and on the [projects page](https://www.sarthakchitade.in/projects).

## Say hello

The quickest way is [email](mailto:chitadesarthak@gmail.com). [LinkedIn](https://www.linkedin.com/in/sarthakchitade)
works too, and so does the [resume](https://www.sarthakchitade.in/resume).

---

<details>
<summary><sub>About this repo</sub></summary>

<br />

This repo is the source of [sarthakchitade.in](https://www.sarthakchitade.in): Next.js 14, TypeScript and
Tailwind, deployed on Vercel. The design system is in [`DESIGN.md`](DESIGN.md).

```bash
npm install
npm run dev   # http://localhost:3000
```

The resume at `/resume` redirects to a file in Google Drive (see `next.config.mjs`), so I can replace it
there without redeploying.

</details>

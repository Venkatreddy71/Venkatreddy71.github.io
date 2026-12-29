# Venkat Marthala — Software Engineering Portfolio

Personal developer portfolio for **Venkat Marthala** (`Venkatreddy71`), B.Tech Computer Science and Engineering (Computer Networks) undergraduate at Kakatiya Institute of Technology and Science, Warangal (2023–2027).

Built as a static React + TypeScript + Tailwind CSS application with Three.js / React Three Fiber, Motion, GSAP ScrollTrigger, and GitHub Actions deployment for GitHub Pages (`https://venkatreddy71.github.io/`).

---

## Stack

- **Core:** React 19, TypeScript, Vite (`base: '/'`)
- **Styling & Fonts:** Tailwind CSS v4, local bundled Inter & JetBrains Mono (`@fontsource/*`), Dark (`#09090B`) & Light themes
- **Motion & 3D:** Motion (`motion/react`), GSAP + ScrollTrigger, Three.js + React Three Fiber (lazy-loaded with SVG WebGL/reduced-motion fallback)
- **Icons:** Lucide React
- **Quality & CI:** ESLint (`typescript-eslint`), `tsc -b`, GitHub Actions Pages deploy workflow

---

## Local Development

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run preview
```

---

## Content & Maintenance Guide

All portfolio data is centralized in `src/data/` and static assets live in `public/`:

### 1. Updating Academic Details, Achievements, Certifications, or Links
Edit [`src/data/profile.ts`](src/data/profile.ts):
- **Education:** Update `PROFILE.education` entries (e.g., CGPA, periods, coursework).
- **Certifications:** Update `PROFILE.certifications` (including `issuer`, `credentialId`, `date`, `verificationUrl`, `certificateImage`, and `status`).
- **Links & Availability:** Update `PROFILE.links` (`email`, `github`, `linkedin`, `linkedinVerified`, `leetcode`) and `PROFILE.availability`.

### 2. Updating Your Resume PDF
1. Replace `public/resume/Venkat_Marthala_Resume.pdf` with a public-safe PDF (avoiding personal phone numbers or private metadata).
2. If you change the filename, update `PROFILE.resume.url` and `PROFILE.resume.filename` in `src/data/profile.ts`.

### 3. Adding or Updating a Featured Project
Edit [`src/data/projects.ts`](src/data/projects.ts):
- Append or reorder entries in `PROJECTS`.
- Each project supports:
  - `liveDemoUrl` (`string | null`) and `liveDemoNote`
  - `architectureNodes` & `architectureEdges` for the interactive architecture diagram
  - `caseStudy` fields (`problemStatement`, `overview`, `technicalImplementation`, `backendResponsibilities`, `frontendResponsibilities`, `databaseDesign`, `engineeringDecisions`, `verifiedFeatures`, `limitationsAndImprovements`, `individualContributions`, `contributors`, `inspectedFiles`).
- Deep-linked case study URLs use hash routing (`#/projects/<slug>`) so GitHub Pages never returns a 404.

### 4. Updating Technical Skills
Edit [`src/data/skills.ts`](src/data/skills.ts) to update `SKILL_CATEGORIES` (`repo-verified`, `resume-confirmed`, or `academic-confirmed` badges + optional `projectRef` links) or `LEARNING_INTERESTS`.

### 5. Refreshing Public GitHub Metadata
Run the sync script to refresh [`src/data/github.json`](src/data/github.json) from the GitHub REST API:

```bash
npm run sync:github
```

`scripts/sync-github.mjs` excludes empty repos, forks, `my-project` (zero owner commits), and profile repo boilerplate, and calculates repository language byte composition across active authored repositories.

---

## Deployment

Target URL: **`https://venkatreddy71.github.io/`**

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which:
1. Installs dependencies (`npm ci`)
2. Runs ESLint (`npm run lint`) and full TypeScript project-reference validation (`npx tsc -b --noEmit`)
3. Refreshes public repository metadata via `scripts/sync-github.mjs`
4. Builds the production Vite bundle (`npm run build`) and deploys `dist/` to GitHub Pages using `actions/deploy-pages@v4`.

# Bhargav N V — Portfolio

Single-page portfolio for Bhargav N V, Software Developer (Kolar, Karnataka). Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + lucide-react. No CSS framework beyond Tailwind, no UI kit, no backend — a static, content-driven site.

Design language: a bold orange-red canvas (`#E8481D`) with every section rendered as its own rounded off-white card floating on that canvas, mirroring the Dribbble "Magecom" reference. Light theme only — there is no dark mode.

---

## 1. Prerequisites

- **Node.js 20+** (built and tested on Node v22.23.2 — Next.js 16 requires Node 20.9+)
- **npm** (ships with Node; tested on npm 10.9.8). Yarn/pnpm/bun work too if you prefer, just swap the commands below.

Check your versions:

```bash
node -v
npm -v
```

## 2. Install

From the project root (this folder):

```bash
npm install
```

This installs Next.js, React 19, Tailwind CSS v4, Framer Motion, and lucide-react — no other runtime dependencies.

## 3. Run the dev server

```bash
npm run dev
```

Opens on [http://localhost:3000](http://localhost:3000) (Turbopack dev server, hot-reloads on save). If port 3000 is taken, Next.js will automatically try 3001, etc. — check the terminal output for the actual port.

## 4. Type-check, lint, build

```bash
npm run lint    # ESLint (flat config, next/core-web-vitals + TypeScript rules)
npm run build   # production build — also runs the TypeScript compiler
```

Both should exit clean with no errors/warnings. `npm run build` outputs to `.next/` (already gitignored).

## 5. Run the production build locally

```bash
npm run build
npm run start
```

Serves the optimized production build on [http://localhost:3000](http://localhost:3000) (or the next free port).

---

## Project structure

```
src/
  app/
    layout.tsx        Root layout — fonts (Space Grotesk + Inter), <html>/<body>, metadata
    page.tsx           Assembles the page: Navbar, Hero, About, Skills, Experience, Projects, EducationCerts, Footer, FloatingActions
    globals.css         Design tokens (CSS custom properties), Tailwind v4 @theme mapping, base styles
    icon.tsx             Generated favicon (orange "B" monogram, via next/og ImageResponse)
  components/          One file per section/UI piece — see "Components" below
  lib/
    data.ts             ALL page content lives here (profile, stats, skills, experience, projects, education, certifications, nav links)
public/
  Bhargav_NV_CV.pdf     Downloadable resume (served at /Bhargav_NV_CV.pdf)
  images/                Project photos + About-section accent photo
```

### Components

| File | Purpose |
|---|---|
| `Navbar.tsx` | Sticky nav bar — hidden until you scroll past the hero, then slides in (cream background, never overlaps the hero's own embedded nav row) |
| `Hero.tsx` | Full hero card: embedded nav row, headline, tagline, circular "View My Work" CTA, resume/LinkedIn/GitHub links |
| `Logo.tsx` | Wordmark + dot-grid icon, reused in Hero's inline nav and the sticky Navbar |
| `About.tsx` | Bio paragraph, animated stat counters, gradient monogram avatar + small accent photo |
| `Skills.tsx` | 4 category cards (Backend/Frontend/Database/Tools) with animated proficiency bars, colored tech-stack tag cloud |
| `Experience.tsx` | Alternating timeline, expandable cards, achievement badges |
| `Projects.tsx` | 3 project cards with cover photos, tech pills, 3D tilt-on-hover, "View Project" / "Private deployment" state |
| `EducationCerts.tsx` | Horizontally-scrollable (on mobile) education + certification cards |
| `Footer.tsx` | Contact CTA, social links, copyright |
| `FloatingActions.tsx` | "Hire Me" + back-to-top buttons, appear after scrolling past the hero |
| `SectionShell.tsx` | Shared wrapper — renders the rounded off-white card on the orange canvas; every section except Hero uses this |
| `Reveal.tsx` | Scroll-triggered fade/slide-in wrapper (Framer Motion `whileInView`) |
| `AnimatedCounter.tsx` | Counts up from 0 to a stat's numeric value when scrolled into view |
| `TiltCard.tsx` | Mouse-tracked 3D tilt effect for project cards (desktop only — no-ops on touch) |
| `BrandIcons.tsx` | Hand-rolled GitHub/LinkedIn SVG icons (lucide-react v1 dropped brand/logo icons) |

---

## Editing content

**Everything text-based lives in `src/lib/data.ts`** — name, tagline, stats, skills, experience, projects, education, certifications, nav links. It's sourced directly from `Bhargav_NV_CV.pdf`; if the CV changes, update this file to match rather than editing copy inline in components.

- **GitHub link:** `profile.github` is `null` — his CV has no GitHub URL yet (`[add GitHub profile URL]`). Once he shares it, set `profile.github` to the URL string and the GitHub icons in the hero/footer go live automatically (they currently render greyed-out with a "coming soon" tooltip).
- **Resume download:** served from `public/Bhargav_NV_CV.pdf`. Replace that file (keep the same filename) to update what visitors download.
- **Stats on the About section:** written to be accurate against the CV, not inflated — recompute them if his experience/project count changes rather than reusing generic numbers.

## Images

All local, in `public/images/` (no external hotlinking):

- `project-easenest.jpg` — project card cover
- `about-workspace.jpg` — small decorative accent photo next to the About monogram

These are royalty-free stock photos representing each project's domain (e-commerce / healthcare-tech / clinical data), **not real screenshots or a photo of Bhargav** — there's no verified photo of him yet, so the About section uses a gradient "BNV" monogram avatar instead. To swap in a real photo of him: add the file to `public/images/`, then replace the monogram block in `About.tsx` with a `next/image` `<Image>` (same pattern used for the project photos).

To add/replace a project photo, drop the file in `public/images/` and update the matching `image` field in `src/lib/data.ts`'s `projects` array.

## Design tokens

All colors are CSS custom properties in `src/app/globals.css` (`:root`, mapped through Tailwind v4's `@theme inline`):

| Token | Utility | Value | Use |
|---|---|---|---|
| `--bg` | `bg-bg` | `#e8481d` | The orange canvas — full-bleed section backgrounds only, never used as text |
| `--bg-deep` | `bg-brand-deep` / `text-brand` / `border-brand` | `#c93a15` | Darker orange for anything rendered as *text* (WCAG AA-safe against the cream card) |
| `--surface` | `bg-surface` | `#f5f3ec` | The cream card background (outer section shell) |
| `--surface-alt` | `bg-surface-alt` | `#ffffff` | White, for nested cards sitting on top of the cream shell (real surface hierarchy) |
| `--text-primary` / `--text-secondary` / `--text-muted` | `text-text-primary` etc. | near-black / warm grey / darker warm grey | All AA-contrast-checked against `--surface` |
| `--accent-teal` / `--accent-gold` | `text-teal` / `text-gold` | darkened cyan / amber | Text-safe accent colors (small, semantic use — skill bars, links, badges) |
| `--accent-teal-fill` / `--accent-gold-fill` | inline styles only | brighter cyan / amber | Used only for solid fills (gradients, progress bars) where text isn't sitting directly on them |
| `--ink-solid` | `bg-ink` | near-black | Solid CTA fills (hero circle button, "Say Hello", floating "Hire Me") |

There is intentionally **no dark mode** — it was tried and dropped per feedback that it read as cluttered; the site is light-only.

## Known pending item

The GitHub icon shows a "coming soon" tooltip site-wide because Bhargav's CV doesn't have a GitHub URL yet. This isn't a bug — see "Editing content" above for how to wire it up once he sends the link.

## Deploying

This is a standard Next.js app — deploy to [Vercel](https://vercel.com/new) (zero-config, recommended), or anywhere that supports a Next.js Node server / static export. No environment variables or external services are required.

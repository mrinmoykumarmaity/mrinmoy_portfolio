# Mrinmoy Kumar Maity — Personal Developer Portfolio

A cinematic developer portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **custom GLSL shaders**, **GSAP + ScrollTrigger**, and **Lenis** smooth scrolling.

## Features

- **Cinematic Preloader → Hero Handoff**: Organic GLSL-displaced 3D liquid-glass form with merging droplets and a luminous gradient ring (`#FF1744 → #EF008C → #9200FF`). Shows an engineering status sequence, `0–100%` counter, segmented progress bar, **Skip Intro** button + `Escape` support, and runs once per session (`sessionStorage`). Shares the same WebGL object into the hero background.
- **Smooth Scroll Transition**: Lenis synchronized with GSAP ScrollTrigger drives the hero object pullback, headline fade, and rounded-top white editorial sheet rising seamlessly over the dark midnight canvas.
- **Technology Marquee**: Monochrome scrolling strip of verified stack tools (`Python`, `FastAPI`, `Flask`, `React`, `PostgreSQL`, `Docker`, `GitHub`, `TensorFlow`, `Supabase`, `AWS`).
- **Interactive Expertise Section**: Desktop split-screen sticky 3D sculpture synced to six scrollable numbered categories (`01–06`) with clean vertical stacking on mobile.
- **Asymmetric Project Gallery & Case Studies**: All five GitHub repositories featured with dedicated `/projects/[slug]` routes containing problem, solution, architecture, stack, contribution, verification notes, and external links. Only verified repository facts are included.
- **Education & Verified Credentials**: BCA (Kharagpur College, expected Nov 2027), BharatCares internship (AICTE & IBM SkillsBuild), Anthropic certification, and IBM certification.
- **Interactive Footer Monogram**: Oversized WebGL-distorted `MM` monogram with pointer-reactive ripple and crimson-to-violet spotlight sheen.
- **Accessibility & Performance**: Reduced-motion bypass (`prefers-reduced-motion`), WebGL error boundary & static CSS fallbacks, DPR capping, off-screen `IntersectionObserver` pausing, resource disposal on unmount, focus-trapped full-screen navigation menu, and zero touch-device cursor interference.

## Enable Resume Download

The Hero, Navigation Overlay, and Footer automatically enable the **Download Resume** links as soon as your PDF is placed at:

```text
public/resume.pdf
```

No code edits are required.

## Central Data Configuration

All identity details, links, expertise items, projects, case studies, education, and credentials live in:

- [src/data/portfolio.ts](./src/data/portfolio.ts)

## Local Development

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Check

```powershell
npm run lint
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repository to GitHub (e.g., `mrinmoykumarmaity/portfolio`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects **Next.js** — keep the default build command (`next build`) and output settings.
4. Click **Deploy**.
5. (Optional) Add `public/resume.pdf` before pushing so the live site enables resume downloads automatically.

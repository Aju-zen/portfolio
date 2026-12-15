# Ajay R — Personal Portfolio Website

Personal portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide React. Designed for deployment on Cloudflare Pages.

## Project Structure

- `src/data/portfolio.ts` — Centralized data layer for personal info, projects, client work, skills, education, and certifications.
- `src/components/` — Reusable UI and section components (`Navbar`, `Hero`, `SectionHeading`, `ProjectCard`, `ProjectVisual`, `ClientWorkCard`, `AboutSection`, `SkillCategoryCard`, `CertificationRow`, `ContactSection`, `Footer`, `ResumeNoticeModal`).
- `public/` — Static assets, `favicon.svg`, `robots.txt`, `sitemap.xml`, and Cloudflare Pages `_headers`.

## Adding Missing Media & Resume Assets

No portrait photo, resume PDF, or project screenshots were included in the workspace. Drop your actual files into the paths below and the site will pick them up automatically:

1. **Hero Personal Photograph**
   - Path: `public/images/portrait.png` (configured in `src/data/portfolio.ts`).

2. **Downloadable Resume PDF**
   - Path: `public/resume/Ajay_R_Resume.pdf`
   - Clicking **Download Resume** checks for a valid PDF at `/resume/Ajay_R_Resume.pdf`. Until provided, a modal lets visitors request the resume via email.

3. **Client Project Screenshot (Optional)**
   - Path: `public/images/projects/sneha-wire-netting.webp`
   - Until provided, the Sneha Wire Netting card displays a custom architectural wireframe schematic.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Deploying to Cloudflare Pages

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** 20+ (tested on Node 22)

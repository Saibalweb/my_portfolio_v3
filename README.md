# Saibal Kole — Developer Portfolio

A desktop-first Next.js App Router portfolio based on the light and dark desktop screens in the Stitch project **Freelance Developer Portfolio Website**.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm run build
npm start
```

## Structure

- `app/`: App Router routes for the single-page home, `/work` index, `/work/[slug]` case studies, and `/blog`. Also contains layout, metadata, favicon, sitemap, and robots.
- `app/globals.css`: semantic light/dark theme tokens, base element defaults, and custom breakpoints. Layout and component styles use Tailwind utilities.
- `components/ui/`: locally owned shadcn-style primitives using Radix, Tailwind, and class-variance-authority.
- `components/`: portfolio sections, project cards and previews, theme switching, navigation, and inquiry form. `case-study-mdx.tsx` provides media and callout components for case-study MDX; `project-cta.tsx` is the shared conversion band.
- `content/blog/`: MDX blog posts.
- `content/work/`: MDX case studies. Frontmatter drives cards and detail-page metadata; the body drives the narrative.
- `lib/projects.ts`: project frontmatter parsing, ordering, featured selection, and adjacent-project navigation.
- `lib/portfolio.ts`: profile, navigation, services, process, experience, and technologies.
- `public/work/<slug>/`: covers, screenshots, posters, and demo videos for each project.
- `references/`: refreshed Stitch desktop HTML and source content retained for comparison.

## Navigation

- Home → `/#home`
- Work → `/work` (always a page, never an in-page scroll target)
- Blog → `/blog`
- Contact → `/#contact` — from any page this navigates home and scrolls to the inquiry form.
- Project cards link to `/work/<slug>`. Old `/project/<slug>` URLs redirect there permanently.

## Adding a project

1. Create `content/work/<slug>.mdx`.
2. Fill in the frontmatter (`name`, `title`, `category`, `status`, `description`, `stack`, `features`, and optional `role`, `timeline`, `year`, `liveUrl`, `liveNote`, `repoUrl`, `cover`, `gallery`, `video`). `featured: true` includes it in the home-page selection; `order` controls listing position.
3. Add media to `public/work/<slug>/` and reference it in the frontmatter.
4. The case study is statically generated at build time.

```yaml
---
name: "Project name"
title: "Short descriptive title"
category: "Category · Platform"
status: "Status label"
description: "One or two sentences used on cards and in metadata."
role: "Your role"
featured: true
order: 1
stack: ["React Native", "Node.js"]
features: ["Feature one", "Feature two"]
liveUrl: "https://example.com"
cover:
  src: "/work/project-slug/cover.webp"
  alt: "Cover description"
  width: 1600
  height: 1000
video:
  src: "/work/project-slug/demo.mp4"
  poster: "/work/project-slug/demo-poster.webp"
  title: "Product demo"
---
```

Inside the MDX body, `CaseStudyFigure`, `CaseStudyVideo`, `Callout`, and `MetricGrid` are available. Gallery images declared in frontmatter are rendered after the narrative, and the demo video is placed directly after the Overview section.

Media is optional. Without a cover, the illustrated interface preview is used, so pages never break while assets are being prepared. Prefer WebP/AVIF images and compressed H.264 MP4 videos with a poster frame.

## Behavior

- The theme follows the system preference initially; the header toggle persists the visitor's choice.
- Mobile navigation uses a keyboard-accessible Radix dialog.
- Each project has a shareable, indexable case-study URL with per-page metadata, a canonical URL, and JSON-LD.
- The inquiry form validates required fields and prepares a mailto draft. Visitors must send it from their email app; no backend delivery service is configured.
- Contact links support email, phone, WhatsApp, LinkedIn, and GitHub. The email address can be copied.

The updated Stitch project no longer included a standalone portrait asset, and its desktop preview showed a broken portrait. A developer monogram fills that space without an external image dependency. Replace the monogram in `components/hero.tsx` with your portrait when available.

Claims and experience descriptions use the supplied portfolio source. Unverified performance figures, uptime numbers, delivery guarantees, and placeholder social links from the generated design were omitted.

## Verification

`npm run typecheck`, `npm run lint`, and `npm run build` pass. The production build statically generates the home page, `/work`, every `/work/<slug>` case study, the blog routes, `sitemap.xml`, and `robots.txt`.

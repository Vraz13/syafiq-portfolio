# Muhammad Firas Syafiq — Portfolio

An editorial, static-first professional portfolio built with Astro and strict TypeScript.

## Getting started

```sh
npm install
npm run dev
```

The development server is available at `http://localhost:4321`.

## Project structure

```text
public/                      Approved static assets
src/
  components/                Shared navigation, cards, and audience pathways
  data/                      Central site, contact, and experience records
  content.config.ts          Schemas for projects, insights, and products
  content/
    projects/                Approved case-study Markdown entries
    insights/                Published article Markdown entries
    products/                 Approved catalogue Markdown entries
  layouts/                   Shared HTML shell, SEO, fonts, and global styles
  pages/                     Static routes and published detail pages
```

Only entries marked `published` are generated as public pages. Do not publish project metrics or business details until verified and approved for public use. Conceptual visuals must be explicitly labelled as illustrative. The contact configuration intentionally contains only approved email and social links; do not add a phone number.

The product area is an inquiry-led catalogue. There is no cart, checkout, billing, database, authentication, backend, or online form submission.

## Routes

Home, About, Experience, Education & Achievements, Projects, Insights, Products & Solutions, Collaborate, and Contact. Project, insight, and product detail routes are generated only from published content entries.

## Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build locally |

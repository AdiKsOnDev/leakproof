# Leakproof website

The source of [leakproof.me](https://leakproof.me), the website of Leakproof, a web design and development studio in Dubai.

Built with React, TypeScript, Sass, GSAP and Vite. Every page is prerendered to static HTML and hosted on GitHub Pages.

## Getting started

You need Node.js 22.

```sh
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run lint` | Checks code and formatting with ESLint; add `-- --fix` to fix what it can |
| `npm run build` | Type-checks, builds and prerenders the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## Project structure

| Path | Contents |
| --- | --- |
| `src/pages/` | One component per route; the routes are in `src/App.tsx` |
| `src/components/` | Page sections, with shared pieces in `ui/` and `layout/` |
| `src/data/` | Site copy, projects, blog posts and page metadata |
| `src/hooks/`, `src/utils/` | Shared hooks and helpers |
| `src/motion/` | The animated Leakproof mark and scroll reveals |
| `src/styles/` | Sass partials; colours and type sizes are in `_tokens.scss` |
| `scripts/` | The build step that prerenders pages |
| `public/` | Files served as they are, including project screenshots |

## Changing content

- **Copy:** edit `src/data/siteContent.ts`.
- **Projects:** add a record to `src/data/projects.ts`. See [docs/projects.md](docs/projects.md).
- **Blog posts:** add a record to `src/data/blogPosts.ts`.
- **New pages:** add the route to `src/App.tsx` and its title and description to `src/data/pageMetadata.ts`.
- **Removed pages:** add the old path to `src/data/retiredPaths.ts` so it redirects to `/services`.

## How the build works

`npm run build` creates a browser bundle and a server bundle. `scripts/generate-static-routes.mjs` then renders each route to its own HTML file with its metadata, and writes the redirects, `404.html`, `sitemap.xml` and `robots.txt`. In the browser, React hydrates the prerendered page.

The contact form posts to Formspree, so the site needs no backend or environment variables.

## Deployment

Pull requests are linted and built by GitHub Actions. Merging to `main` runs the same checks and deploys to GitHub Pages.

## Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org/).
- Notable changes go in [CHANGELOG.md](CHANGELOG.md).
- Animations respect the visitor's reduced-motion setting.

# Kartik Karkera · Portfolio

Personal portfolio of Kartik Karkera: experience, projects, skills, certifications and education.

**Live:** https://kartik11082.github.io/Portfolio/

## Stack

A single static, semantic HTML page (`index.html`) with one stylesheet (`src/styles.css`), built with Vite. No framework, no client-side rendering: all content is in the HTML. The Newsreader variable font is self-hosted through `@fontsource-variable/newsreader`. ESLint and Prettier handle linting and formatting.

## Notable details

- **Navigation** uses native links on one scrolling page. The desktop sidebar tracks the current company or project category. On smaller screens the main links stay at the top, with shortcuts inside Experience and Projects. Direct links such as `#exp-kapi` and `#project-traceline` work even without JavaScript.
- **Project stories** pair a screenshot or inline SVG with implementation details and an outcome. Each project links to its source and any available demo.
- **Analytics:** optional, cookie-free [Umami](https://umami.is/). Disabled unless `VITE_UMAMI_WEBSITE_ID` is set (see `.env.example`). Clicks are tracked with `data-umami-event` attributes in the markup.

## Layout

```
index.html                 intro, experience, projects, education, skills and contact
src/styles.css             all styles
src/main.js                starts analytics, navigation and the dot pattern
src/navigation.js          marks the current link as the visitor scrolls
src/dot-grid.js            responds to pointer movement when motion is allowed
src/analytics.js           loads Umami when a website ID is set
src/assets/projects/       project screenshots (WebP)
public/                    resume.pdf and og-image.png, copied as-is into the build
.github/workflows/deploy.yml   GitHub Pages deploy
```

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs the static site to `dist/`. `npm run preview` serves that build. `npm run lint` runs ESLint.

To enable analytics locally, copy `.env.example` to `.env.local` and set `VITE_UMAMI_WEBSITE_ID=<your-umami-website-id>`. Analytics stays off in dev mode.

## Deploy

`.github/workflows/deploy.yml` runs on every push to `main` (or manually). It installs with `npm ci` on Node 24, runs `npm run build`, and publishes `dist/` to GitHub Pages.

- `BASE_PATH` comes from the Pages configuration, so the build works under the `/Portfolio/` subpath. It defaults to `/` locally. To reproduce the Pages build: `BASE_PATH=/Portfolio/ npm run build`.
- `VITE_UMAMI_WEBSITE_ID` is read from a repository secret of the same name.

# Kartik Karkera · Portfolio

Personal portfolio of Kartik Karkera: experience, projects, and certifications.

**Live:** https://kartik11082.github.io/Portfolio/

## Stack

A single static, semantic HTML page (`index.html`) with one stylesheet (`src/styles.css`), built with Vite. No framework, no client-side rendering: all content is in the HTML.

## Notable details

- **Analytics:** optional, cookie-free [Umami](https://umami.is/). Disabled unless `VITE_UMAMI_WEBSITE_ID` is set (see `.env.example`).

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs the static site to `dist/`. `npm run lint` runs ESLint.

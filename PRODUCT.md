# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Recruiters and hiring managers screening candidates for data engineering roles. They skim on desktop between other candidates, often arriving from LinkedIn or a resume link. ATS parsers, search crawlers and AI screeners read the same page without running JavaScript.

## Product Purpose
Personal portfolio for Kartik Karkera. Success: within a few seconds a reviewer knows he is a data engineer, sees credible evidence (pipeline work, certifications, awarded projects), and finds the resume or a way to contact him.

## Positioning
Data engineer with production pipeline experience (event-driven pipelines, hot–cold storage, ETL on AWS at PyCray), current ML Engineer Intern at Kapi Advisors, AWS Data Engineer and Databricks Spark certified, with hackathon wins on data-heavy projects.

## Capabilities and Constraints
- Single static HTML page built with Vite; all content must be present in the served HTML (no client-side rendering).
- Hosted on GitHub Pages at https://kartik11082.github.io/Portfolio/ (no custom domain). The build runs under the /Portfolio/ subpath, so asset links must not assume the root.
- Umami analytics via data-umami-event attributes; keep them.
- Resume is public/resume.pdf.

## Evidence on Hand
- Experience, education, projects and certifications already in index.html.
- Project cover illustrations: src/assets/projects/{duo,traceline,chihuahua-muffin,waypoint,potionwatch}.svg.
- Credential links for AWS Data Engineer, AWS Solutions Architect, Databricks Spark.
- No portrait photo, no testimonials, no volume or throughput metrics beyond those on the page. Do not invent any.

## Product Principles
- Data engineering first: lead with the strongest data evidence.
- Skimmable over complete: the resume PDF holds the detail.
- Machine-readable by default: semantic HTML and structured data.
- Restraint: tasteful and minimal, never a styled resume.

## Accessibility & Inclusion
WCAG 2.2 AA. Motion only for the dot grids (behind the Intro, and in the side margins of the other tabs), whose dots grow near the mouse; it stays still for touch and when the OS asks for reduced motion. Keyboard and screen-reader friendly; works without JavaScript.

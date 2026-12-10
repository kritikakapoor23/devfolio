# devfolio

Personal portfolio of **Kritika Kapoor** — AI / full-stack engineer. Built with React, TypeScript and Vite.

🔗 **Live:** [devfolio-gules.vercel.app](https://devfolio-gules.vercel.app)

<p align="center">
  <img src="https://github.com/user-attachments/assets/e0bae69f-ecd6-4dd3-b52f-afda35c7331f" width="32%" alt="Hero section" />
  <img src="https://github.com/user-attachments/assets/ce736f70-cee9-40b4-a6f0-7a081ed3a7eb" width="32%" alt="Projects section" />
  <img src="https://github.com/user-attachments/assets/8a65bfdb-2da1-495f-94ce-5ab75b59eb0d" width="32%" alt="About section" />
</p>

## Features

- Hero, speciality, experience, projects, skills, about and contact sections, all data-driven from a single typed content file
- Light / dark theme toggle, persisted to `localStorage` with a system-preference fallback and no flash on load
- Scroll-reveal animations and scroll-spy navigation (active nav link tracks the visible section)
- Fully responsive, down to a collapsible mobile nav

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for dev server and build
- Plain CSS with custom properties for theming (no CSS framework)

## Project structure

\`\`\`
src/
  components/   UI sections (Header, Hero, Speciality, Projects, ...)
  hooks/        useTheme, useActiveSection, useReveal
  data.ts       all portfolio content (experience, projects, skills, ...)
  types.ts      shared content types
\`\`\`

## Getting started

\`\`\`bash
npm install
npm run dev      # start the dev server
npm run build     # type-check and build for production
npm run lint      # run eslint
\`\`\`

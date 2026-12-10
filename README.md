# devfolio

Personal portfolio of **Kritika Kapoor** — AI / full-stack engineer. Built with React, TypeScript and Vite.

🔗 **Live:** [devfolio-gules.vercel.app](https://devfolio-gules.vercel.app)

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

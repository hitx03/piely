# PIELY Stack Scaffold

This repository houses the monolithic Next.js 15 application that will power the piely founder co-pilot. The scaffold is wired with Tailwind CSS, Prisma + Supabase helpers, Storybook, Jest/Testing Library, and Playwright so contributors can build product, stories, and tests from one place.

## Prerequisites

- Node.js v20.18.0 (`nvm use` reads `.nvmrc`)
- npm 10.9+
- A running Postgres database (local Docker, Supabase, or Neon)

## Getting started

```bash
cp .env.example .env # update credentials
npm install
npm run dev
```

Navigate to http://localhost:3000 to see the placeholder shell.

## Useful scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the Next.js development server |
| `npm run build` | Create a production build |
| `npm run lint` | ESLint using Airbnb + Next rules |
| `npm run typecheck` | TypeScript project validation |
| `npm test` | Jest + Testing Library suite |
| `npm run test:coverage` | Jest coverage report |
| `npm run storybook` | Launch Storybook at http://localhost:6006 |
| `npm run storybook:build` | Build the Storybook static bundle |
| `npm run playwright` | Execute Playwright end-to-end specs |
| `npm run prisma:migrate` | Apply pending Prisma migrations |
| `npm run seed` | Run the Prisma seed script |
| `npm run format` | Format the repo with Prettier |

Husky + lint-staged enforce linting/formatting before commits, and commitlint ensures Conventional Commit messages.

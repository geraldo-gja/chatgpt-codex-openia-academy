# Agent Guidelines

## Project summary

This repository is a Next.js Pages Router site used for Codex collaboration exercises. Prefer small, reviewable diffs and fast iteration with the development server.

## Key entrypoints

- `pages/index.tsx` composes the home page.
- `pages/_app.tsx` wraps every page and loads global styles and analytics.
- `components/` contains reusable page sections and UI components.
- `styles/globals.css` defines global styles and Tailwind imports.

## Development workflow

- Use the pnpm version specified by `packageManager` in `package.json`.
- Run `pnpm install` to install dependencies, then `pnpm dev` for local development.
- On Windows, if Turbopack fails because it cannot create a symbolic link, use `pnpm exec next dev --webpack` for development.

## Validation workflow

- Run `pnpm lint` for ESLint checks.
- Run `pnpm typecheck` for TypeScript checks.

## Guardrails

- Use the development server for iterative changes so hot reload continues to work.
- Do not run `pnpm build` during interactive agent work; a production build can disrupt the development server's `.next` assets.
- Keep diffs scoped to the task. Prefer TypeScript for new components and utilities, and place component-specific styles beside the component when practical.
- If dependencies change, update `pnpm-lock.yaml` and restart the development server.

## Definition of done

- `pnpm lint` and `pnpm typecheck` pass.
- Document manual smoke checks performed and their results.
- Prepare a PR summary and test plan for review.

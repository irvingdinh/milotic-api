# Repository Guidelines

## Project Structure & Module Organization
- `src/` — NestJS app code.
  - `src/core/` — global modules/services (config, Prisma, Firebase, LLM, utils).
  - `src/api/` — request-facing services and API composition.
  - `src/app.module.ts`, `src/main.ts` — wiring and bootstrap.
- `prisma/` — Prisma schema and database config.
- `dist/` — compiled output.
- `.env.example` — required env vars; copy to `.env` locally.

## Build, Test, and Development Commands
- `pnpm start:dev` — run the app in watch mode.
- `pnpm start` — start via Nest CLI (ts-node transpile-on-run).
- `pnpm build` — compile TypeScript to `dist/`.
- `pnpm start:prod` — run compiled app from `dist/main.js`.
- `pnpm lint` — ESLint with auto-fix; `pnpm format` — Prettier on `src/**` and `test/**`.
- Testing: `pnpm test`, `pnpm test:watch`, `pnpm test:cov`, `pnpm test:e2e`.
- Prisma: `pnpm prisma migrate dev` (requires `DATABASE_URL`), then `pnpm prisma generate`.

## Coding Style & Naming Conventions
- Language: TypeScript (strict-ish), 2-space indentation.
- Prettier: single quotes, trailing commas (see `.prettierrc`).
- ESLint: TypeScript rules + `simple-import-sort` for ordered imports.
- Filenames: `*.module.ts`, `*.service.ts`, `*.controller.ts`.
- Classes: PascalCase; methods/vars: camelCase; enums: PascalCase; constants: UPPER_SNAKE_CASE.

## Testing Guidelines
- Framework: Jest. Unit tests live next to code as `*.spec.ts`; e2e tests in `test/`.
- Run coverage via `pnpm test:cov`; target ≥80% line coverage for new/changed code.
- Keep tests deterministic; mock external services (Prisma, Firebase, LLM) where feasible.

## Commit & Pull Request Guidelines
- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:` (e.g., `feat(api): add auth guard`).
- PRs must include: concise description, linked issues, steps to test, and any schema or env changes.
- Add screenshots or logs when behavior changes; call out migrations and breaking changes.

## Security & Configuration Tips
- Env vars validated via Joi: `PORT`, `DATABASE_URL`, `FIREBASE_SERVICE_ACCOUNT`, `OPENAI_API_KEY`.
- Never commit secrets. Update `.env.example` when adding variables.
- Database: MySQL via Prisma. After schema changes, run `pnpm prisma migrate dev && pnpm prisma generate`.

## Architecture Overview
- `CoreModule` exports shared services (config, Prisma, Firebase, LLM).
- `ApiModule` composes request-level services; `ApiService` centralizes auth and error handling.

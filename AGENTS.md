# Repository Guidelines

## Project Structure & Module Organization
- `src/` — NestJS app code.
  - `core/` — global modules/services (config, Prisma, Firebase, LLM, utils).
  - `api/` — request-facing services and API composition.
  - `app.module.ts` / `main.ts` — app wiring and bootstrap.
- `prisma/` — Prisma schema and database config.
- `dist/` — compiled output (build artifacts).
- `.env.example` — required env vars; copy to `.env` locally.

## Build, Test, and Development Commands
- `pnpm start:dev` — run the app with watch mode.
- `pnpm start` — start in normal mode; uses TypeScript transpile-on-run via Nest CLI.
- `pnpm build` — compile to `dist/`.
- `pnpm start:prod` — run compiled app from `dist/main.js`.
- `pnpm lint` — run ESLint with auto-fix.
- `pnpm format` — run Prettier on `src/**` and `test/**`.
- `pnpm test` | `test:watch` | `test:cov` | `test:e2e` — Jest unit, watch, coverage, and e2e.
- Prisma: `pnpm prisma generate`, `pnpm prisma migrate dev` (requires `DATABASE_URL`).

## Coding Style & Naming Conventions
- Language: TypeScript (strict-ish). Indent with 2 spaces.
- Prettier: single quotes, trailing commas (`.prettierrc`).
- ESLint: TypeScript rules + `simple-import-sort` for ordered imports.
- Files: `*.module.ts`, `*.service.ts`, `*.controller.ts` (if added).
- Classes: PascalCase; methods/vars: camelCase; enums: PascalCase; constants: UPPER_SNAKE_CASE.

## Testing Guidelines
- Framework: Jest. Place unit tests as `*.spec.ts` near the code.
- e2e tests live under `test/` (configure `test/jest-e2e.json`).
- Run `pnpm test:cov`; target ≥80% line coverage for new/changed code.

## Commit & Pull Request Guidelines
- Use Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`.
- Keep subject ≤72 chars; include scope when useful (e.g., `feat(api): add auth guard`).
- PRs must include: concise description, linked issues, steps to test, and any schema or env changes.
- Add screenshots or logs when behavior changes.

## Security & Configuration Tips
- Required env vars validated via Joi: `PORT`, `DATABASE_URL`, `FIREBASE_SERVICE_ACCOUNT`, `OPENAI_API_KEY`.
- Never commit secrets. Update `.env.example` when adding new variables.
- Database: MySQL via Prisma. After schema changes: `pnpm prisma migrate dev && pnpm prisma generate`.

## Architecture Overview
- `CoreModule` exports shared services (config, Prisma, Firebase, LLM).
- `ApiModule` composes request-level services; `ApiService` centralizes auth and error handling.

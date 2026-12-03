# Atelier Store

Next.js eCommerce app — initial scaffold only.

**Stack:** Next.js 16 (App Router, Turbopack) · TypeScript · Tailwind CSS v4 · Better Auth · Drizzle ORM · Postgres on Neon

## Requirements

- Node.js ≥ 24 (see `.nvmrc`; run `nvm use`)
- A Neon Postgres database

## Getting started

```bash
nvm use
npm install
cp .env.example .env.local   # fill in DATABASE_URL and BETTER_AUTH_SECRET
npm run dev
```

## Scripts

| Script                  | Purpose                                                    |
| ----------------------- | ---------------------------------------------------------- |
| `npm run dev`           | Start the dev server                                       |
| `npm run build`         | Production build (needs env vars set)                      |
| `npm run lint`          | ESLint                                                     |
| `npm run typecheck`     | TypeScript check                                           |
| `npm run db:generate`   | Generate SQL migrations from the Drizzle schema            |
| `npm run db:migrate`    | Apply migrations to the database                           |
| `npm run db:push`       | Push schema directly (prototyping)                         |
| `npm run db:studio`     | Open Drizzle Studio                                        |
| `npm run db:seed`       | Upsert the sample categories and products                  |
| `npm run auth:generate` | Generate Better Auth tables into `src/db/schema/auth.ts`   |

## Project structure

```
src/
  app/
    api/auth/[...all]/route.ts   Better Auth route handler
    layout.tsx, page.tsx         App shell (placeholder)
  db/
    index.ts                     Drizzle client (Neon HTTP driver)
    schema/index.ts              Schema barrel
    schema/catalog.ts            categories + products (with stock) tables
    seed.ts                      Sample catalogue seed (npm run db:seed)
  lib/
    auth.ts                      Better Auth server instance (Drizzle adapter)
    auth-client.ts               Better Auth React client
    products.ts                  Cached product reads from the database
    catalog.ts                   Storefront types, helpers and editorial content
drizzle.config.ts                drizzle-kit config
drizzle/                         Generated SQL migrations (committed)
```

## Next steps for auth

Better Auth is wired up but has no tables or sign-in methods yet:

1. `npm run auth:generate` to create `src/db/schema/auth.ts`
2. Add `export * from "./auth";` to `src/db/schema/index.ts`
3. `npm run db:generate && npm run db:migrate`
4. Enable sign-in methods (e.g. `emailAndPassword`, social providers) in `src/lib/auth.ts`

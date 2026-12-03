// Drizzle table definitions live in this folder and are re-exported here.
// Both the Drizzle client (src/db/index.ts) and Better Auth's adapter read
// this barrel, so every new schema file must be exported below.
//
// Better Auth's core tables (user, session, account, verification) are not
// generated yet; create them with `npm run auth:generate`, then add
// `export * from "./auth";` here and run `npm run db:generate && npm run db:migrate`.
export * from "./catalog";

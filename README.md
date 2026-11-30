# Dukaan Dost (Part 1: frontend prototype)
Run: `npm install && npm run dev` (Node 18+). Build check: `npm run build`.
## Architecture
- `src/services/*` hold all business logic; only `StorageService` touches localStorage. UI reads state via `useDB()` and calls services.
- Part 2: replace `StorageService` internals (and make service methods async) with Supabase tables + RLS; voice parsing moves server-side.
- Money is integer paise. Estimated profit = sales - expenses - stock purchases (no COGS, so not actual profit). Repayments are never sales.
## Status
Done: types, seed data (6 customers, 5 suppliers, 10 products, ~38 txns), services, voice parser. All screens built (untested: run npm install && npm run build).

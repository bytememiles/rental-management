# Claude / AI assistant context

Use this file together with **[`README.md`](README.md)** for full project documentation: architecture, features, screenshots, and `bin/` scripts. **[`AGENTS.md`](AGENTS.md)** mirrors the same command rules for Cursor-style agents; keep changes in sync when updating workflow expectations.

## Running commands

All backend and frontend commands must run **inside Docker containers**, never directly on the host. Use the `bin/` scripts from the repo root:

- `bin/exec <service> <command>` — run an arbitrary command in a container (e.g. `bin/exec backend bundle exec rails console`)
- `bin/lint [backend|frontend|all] [--fix]` — typecheck + lint
- `bin/fmt [backend|frontend|all]` — format
- `bin/test` — show available test targets
- `bin/test all` — run all tests (backend + frontend + e2e)
- `bin/test backend` — backend tests only (rspec)
- `bin/test frontend` — frontend tests only (vitest)
- `bin/test e2e` — end-to-end tests (Playwright, runs against Docker services)
- `bin/test openapi` — generate OpenAPI schema from request specs

Do **not** run `bunx`, `bun run`, `bundle exec`, or similar on the host. The host does not have the project toolchain installed.

## Fast development workflow

1. **Orient** — Read [`README.md`](README.md) for stack, services, and features. Use **[`screenshots/`](screenshots/)** when you need a visual anchor for listings, detail pages, or advanced search.
2. **Implement** — Backend: `backend/` (Rails API). Frontend: `frontend/` (React + Vite).
3. **Check quality** — Run `bin/lint` (and `bin/fmt` if formatting drift matters) before considering work done; run `bin/test` with the smallest relevant target.
4. **Shell access** — Use `bin/exec <service> <command>` so commands run in the correct image with correct env (DB, Redis, `DATABASE_URL`, etc.).

## Project shape (where to look)

| Area | Typical paths |
|------|----------------|
| HTTP API | `backend/config/routes.rb`, `backend/app/controllers/` |
| Auth / roles | `backend/app/models/ability.rb`, `backend/app/controllers/sessions_controller.rb` |
| Frontend routes | `frontend/src/App.tsx` |
| Listings UI | `frontend/src/pages/ListingsPage.tsx`, `frontend/src/features/listings/` |
| Listing detail | `frontend/src/pages/ListingDetailPage.tsx`, `frontend/src/features/listingDetail/` |
| API client | `frontend/src/api/` |
| E2E | `frontend/tests/e2e/` |

## Related docs

- **[`README.md`](README.md)** — HalpRent overview, screenshot gallery, architecture diagram, getting started.
- **[`AGENTS.md`](AGENTS.md)** — agent-oriented mirror of command rules; update both when changing how tools should run commands.

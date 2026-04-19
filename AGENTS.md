# Agent context (Cursor and AI coding tools)

Use this file together with **[`README.md`](README.md)** for full project documentation: architecture, features, screenshots, and `bin/` scripts.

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

1. **Discover behavior** — Read [`README.md`](README.md) (architecture, routes, features). For UI expectations, use **[`screenshots/`](screenshots/)** (listings, detail, advanced search).
2. **Edit code** — Backend lives under `backend/`; frontend under `frontend/` (`src/pages`, `src/features`, `src/api`).
3. **Verify** — After substantive edits, run `bin/lint frontend` and/or `bin/lint backend` (or `all`), then the narrowest `bin/test` target you need (e.g. `bin/test backend` for API-only changes).
4. **One-off commands** — Prefer `bin/exec backend <cmd>` or `bin/exec frontend <cmd>` over ad hoc container invocations.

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

- **[`README.md`](README.md)** — product overview, screenshots, architecture, getting started.
- **[`CLAUDE.md`](CLAUDE.md)** — same command rules for Claude-oriented workflows; keep behavior aligned with this file.

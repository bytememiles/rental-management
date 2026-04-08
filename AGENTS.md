# Running Commands

All backend and frontend commands must run inside Docker containers, never directly on the host. Use the `bin/` scripts:

- `bin/exec <service> <command>` — run an arbitrary command in a container (e.g. `bin/exec backend bundle exec rails console`)
- `bin/lint [backend|frontend|all] [--fix]` — typecheck + lint
- `bin/fmt [backend|frontend|all]` — format
- `bin/test` — show available test targets
- `bin/test all` — run all tests (backend + frontend + e2e)
- `bin/test backend` — backend tests only (rspec)
- `bin/test frontend` — frontend tests only (vitest)
- `bin/test e2e` — end-to-end tests (Playwright, runs against Docker services)
- `bin/test openapi` — generate OpenAPI schema from request specs

Do not run `bunx`, `bun run`, `bundle exec`, or similar commands on the host. The host does not have the project toolchain installed.

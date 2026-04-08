# Product Engineering Challenge

This is a take-home challenge designed to test your product engineering skills — not just technical aptitude, but your ability to think through stated product goals, ask clarifying questions, make obvious enhancements with justification, and develop features end to end.

## What You'll Do

Choose one or more features from the list your interviewer provided and implement them. You're free to add new features, clean up existing abstractions, or do a mix of both. **What** you accomplish matters less than **how** you think about it — your thought process, the trade-offs you weigh, and how you arrive at decisions are what we're evaluating.

**Time box: aim to spend less than 3 hours total.**

### Keep a Running List of Questions

As you work, keep a list of questions you'd normally raise in a scoping or planning meeting — anything unclear in the spec, assumptions you're making, suggestions for the product or business teams, edge cases worth discussing, etc. Bring this list to the follow-up conversation. This is an important part of the exercise.

### Submitting Your Work

When you're done, open a pull request against this repo.

## LLM Usage

You're welcome to use LLM-assisted tooling (Claude Code, Codex, Cursor, etc.) if that's part of your normal workflow. If you don't have your own setup, ask your interviewer for an API key to use with [OpenRouter](https://openrouter.ai). LLM usage is **not** required, but if you do use one, be prepared to discuss your prompting strategies and how you worked with the tool during the challenge.

## Tech Stack

| Layer | Stack |
|---|---|
| **Database** | PostgreSQL 18 + PostGIS |
| **Backend** | Rails 8.1 API (Ruby), Sidekiq, Redis |
| **Frontend** | TypeScript, React 19, Chakra UI v3, Vite |
| **Runtime** | Bun (frontend package manager + dev server) |
| **Testing** | RSpec (backend), Vitest (frontend), Playwright (e2e) |

Everything runs in Docker Compose. See [`docker-compose.yml`](docker-compose.yml) for the full service configuration.

## Getting Started

**Prerequisites:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) (macOS) or Docker Engine + Compose plugin (Linux).

```sh
bin/setup
```

This builds images, starts all services, and seeds the database. Once it finishes, visit **http://localhost:5173**.

### Seed Accounts

| Account | Email | Password |
|---|---|---|
| Admin | `admintest@example.com` | `admintest` |
| Owner | One per seeded `Owner` record (uses the owner's email) | `ownertest` |

## `bin/*` Scripts

All commands run from the project root. These scripts execute inside Docker containers, so you don't need Ruby, Bun, or Node installed locally.

| Script | Purpose |
|---|---|
| `bin/setup` | Build images, start services, seed the database |
| `bin/rails <cmd>` | Run Rails commands in the backend container (e.g. `bin/rails console`, `bin/rails db:migrate`) |
| `bin/test` | Run tests — `bin/test backend`, `bin/test frontend`, `bin/test e2e`, or `bin/test all` |
| `bin/exec <service> <cmd>` | Run an arbitrary command in any service container |
| `bin/fmt` | Auto-format backend (rubyfmt) and frontend (Biome) code |
| `bin/lint` | Lint and security-check backend (RuboCop, Brakeman) and frontend (Biome, tsgo) |
| `bin/db-restore` | Reset the development database to its original seed state |
| `bin/docker-clean` | Remove project containers, volumes, and images for a clean slate |
| `bin/top-users` | Show the top 20 owner accounts ranked by listing activity (for QA login) |
| `bin/qa-listings` | Show the 20 highest- and 20 lowest-activity listings by ID (for QA) |

<details>
<summary>Seed data maintenance scripts</summary>

These are used to regenerate the seed data and are unlikely to be needed during normal development.

| Script | Purpose |
|---|---|
| `bin/db-generate` | Regenerate all fixture JSON, re-seed the database, and produce a fresh `seed.dump` |
| `bin/db-dump` | Dump the development database to `backend/db/seed.dump` |

</details>

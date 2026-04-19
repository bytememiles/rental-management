# HalpRent — Rental listings platform

HalpRent is a full-stack **property-management web application** for small landlords: browse and filter rental listings, open a listing for rich detail (lease, property stats, lead activity), and run **advanced search** with location and structured filters. The backend is a **Rails 8 JSON API** with session-based auth, **CanCan** authorization (admin vs property owner scopes), and **PostGIS** for geo-aware data. The frontend is a **React 19** SPA (Vite, Chakra UI v3, TypeScript) aimed at operators and admins.

The product narrative and domain are documented in-app under **About the Business** (`/business`) and **About the Tech Stack** (`/tech-stack`). This README describes how the repository is organized, how to run it, and how the pieces fit together.

---

## Screenshots

Visual reference for the main UI surfaces. Files live in [`screenshots/`](screenshots/).

### Listings

**Desktop**

![Listings — desktop](./screenshots/Listing_web.png)

**Mobile**

![Listings — mobile](./screenshots/Listing_mobile.png)

### Listing detail

**Desktop**

![Listing detail — desktop](./screenshots/Detail_web.png)

**Mobile**

![Listing detail — mobile](./screenshots/Detail_mobile.png)

**Alternate / empty state**

![Listing detail — alternate](./screenshots/Detail_empty.png)

### Advanced search

![Advanced search — filters and location](./screenshots/Advanced-Search_1.png)

![Advanced search — continued](./screenshots/Advanced-Search_2.png)

---

## Architecture

```mermaid
flowchart LR
  subgraph client [Browser]
    SPA[React SPA]
  end
  subgraph compose [Docker Compose]
    FE[Vite dev server]
    BE[Rails API]
    SK[Sidekiq]
    PG[(PostgreSQL + PostGIS)]
    RD[(Redis)]
  end
  SPA -->|HTTP /api/v1| FE
  FE -->|proxy| BE
  BE --> PG
  BE --> RD
  SK --> RD
  SK --> PG
```

| Layer | Technology |
|-------|------------|
| **Database** | PostgreSQL 18 + PostGIS |
| **Backend** | Rails 8.1 API-only, Sidekiq, Redis, CanCan, Pagy |
| **Frontend** | TypeScript, React 19, Chakra UI v3, Vite |
| **Frontend runtime** | Bun (package manager + scripts inside Docker) |
| **Testing** | RSpec (backend), Vitest unit/component (frontend), Playwright (e2e) |

- **API base path:** `/api/v1` (proxied from the Vite dev server to the backend; see [`docker-compose.yml`](docker-compose.yml) and [`frontend/vite.config.ts`](frontend/vite.config.ts)).
- **Session:** cookie-backed Rails session for JSON API clients (`ApplicationController` + `SessionsController`).
- **Authorization:** `Ability` maps **admin** (full listing access) and **owner** (listings tied to `RentalPropertyPlan` identifiers). Users without an owner scope who are not admins cannot access `/listings` (the UI sends them to `/business`).

---

## Repository layout

| Path | Purpose |
|------|---------|
| [`backend/`](backend/) | Rails app: models, controllers, jobs, specs, `db/schema.rb`, seeds |
| [`frontend/`](frontend/) | React app: `src/pages`, `src/features`, `src/api`, Vitest + Playwright tests |
| [`bin/`](bin/) | **Entry point for all commands** — wrappers that run tools inside Docker |
| [`screenshots/`](screenshots/) | UI screenshots for documentation and design reference |

---

## Features (product surface)

- **Authentication:** sign-in page, session create/destroy/show (`/api/v1/session`).
- **Listings index:** pagination, sorting, status and “days on market” style filters, grid/list density, **advanced search** drawer (filters + location).
- **Listing detail:** metadata, lease summary, **lead activity** (applications, inquiries, tours) with API-backed feeds.
- **Static info pages:** business context and tech stack (`/business`, `/tech-stack`).
- **Health:** `/api/v1/up` used by the footer status badge and Docker healthchecks.

For generated HTTP documentation from request specs, run `bin/test openapi` — output is written to [`backend/doc/openapi.json`](backend/doc/openapi.json).

---

## Prerequisites

[Docker Desktop](https://www.docker.com/products/docker-desktop/) (macOS) or Docker Engine + Compose plugin (Linux). **Do not rely on a local Ruby, Bun, or Node install** for project commands — use the `bin/` scripts (see [`AGENTS.md`](AGENTS.md) and [`CLAUDE.md`](CLAUDE.md)).

---

## Getting started

```sh
bin/setup
```

This builds images, starts services, and seeds the database. Then open **http://localhost:5173** (frontend). The API is exposed at **http://localhost:4242** by default; the SPA proxies `/api/v1` to that service.

### Seed accounts

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admintest@example.com` | `admintest` |
| **Owner** | One per seeded `Owner` record (owner’s email) | `ownertest` |

Use `bin/top-users` and `bin/qa-listings` for discovery of high-activity accounts and listings during QA.

---

## `bin/*` scripts

All commands run from the **repository root**. Scripts execute inside Docker containers.

| Script | Purpose |
|--------|---------|
| `bin/setup` | Build images, start services, seed the database |
| `bin/rails <cmd>` | Rails in the backend container (e.g. `bin/rails console`, `bin/rails db:migrate`) |
| `bin/exec <service> <cmd>` | Arbitrary command in a service (`backend`, `frontend`, `test-runner`, …) |
| `bin/test` | Show targets; `bin/test backend` · `frontend` · `e2e` · `all` · `openapi` |
| `bin/fmt` | Format (rubyfmt + Biome); optional `backend`, `frontend`, or `all` |
| `bin/lint` | Lint + typecheck (RuboCop, Brakeman, Biome, tsgo); optional `backend`, `frontend`, or `all`, and `--fix` |
| `bin/db-restore` | Reset the development DB to the original seed state |
| `bin/docker-clean` | Remove project containers, volumes, and images |
| `bin/top-users` | Top 20 owner accounts by listing activity |
| `bin/qa-listings` | High/low activity listings by ID |

<details>
<summary>Seed data maintenance (regenerating fixtures)</summary>

| Script | Purpose |
|--------|---------|
| `bin/db-generate` | Regenerate fixture JSON, re-seed, refresh `seed.dump` |
| `bin/db-dump` | Dump development DB to `backend/db/seed.dump` |

</details>

---

## AI-assisted development

This repo is set up so **coding agents** (Cursor, Claude Code, and similar) can work quickly without guessing at tooling:

- **[`AGENTS.md`](AGENTS.md)** — rules for agent-style tools (commands, layout, workflow).
- **[`CLAUDE.md`](CLAUDE.md)** — same command contract for Claude-oriented workflows.

Always use **`bin/exec`**, **`bin/lint`**, **`bin/test`**, and **`bin/fmt`** instead of running `bundle exec`, `bun`, or `npm` on the host. For **UI intent**, refer to **`screenshots/`** and this README.

---

## Background

This codebase began as a **product engineering interview challenge**: the emphasis is on product thinking, scope, and end-to-end delivery as much as raw coding. The HalpRent scenario is fictional; the workflows and trade-offs are modeled on real property-management problems. The application is suitable as a **long-lived portfolio or learning project** — the docs above describe the system on its own terms, not only as an exercise.

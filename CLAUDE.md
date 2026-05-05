# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Independent Store — a pnpm monorepo scaffold for an independent e-commerce site with a Next.js storefront and a Supabase backend. The project is in early scaffold stage: pages are placeholders, no real data flow yet.

## Commands

```bash
pnpm dev                 # start storefront dev server (Next.js)
pnpm dev:storefront      # same as above
pnpm build               # build all workspaces
pnpm lint                # lint all workspaces
pnpm typecheck           # typecheck all workspaces (tsc --noEmit)
```

Filter to a single workspace with `pnpm --filter <name> <script>`, e.g.:
```bash
pnpm --filter storefront typecheck
```

Start local infrastructure (Postgres 16 + Redis 7):
```bash
docker compose -f infra/docker-compose.yml up -d
```

Connect to Supabase for hosted Postgres.


There are no tests yet.

## Architecture

```
apps/storefront/     Next.js 15 (App Router, React 19)
packages/shared/     @independent-store/shared — types and constants
packages/config/     @independent-store/config — shared tsconfig.base.json
infra/               Docker Compose for local Postgres + Redis
docs/                Architecture, deployment, admin, SEO notes
```

### Storefront (`apps/storefront`)

- `@/` alias points to `apps/storefront/` root.
- Data layer: `lib/store-content.ts` queries Supabase Postgres via `@supabase/supabase-js`.
- Image storage: Cloudflare R2 (public bucket).
- Admin panel at `/admin` for content management.
- SEO: `sitemap.ts`, `robots.ts`, `ProductJsonLd` component. HTML lang is `zh-CN`.
- `lib/supabase.ts` — Supabase client singleton.
- `lib/seo.ts` — `createPageTitle()` and `createMetadata()` helpers.
- `lib/utils.ts` — `cn()` classname joiner.

### Infrastructure

- **Database**: Supabase Postgres (tables: categories, products, stories)
- **Storage**: Cloudflare R2 for images
- **Deployment**: Vercel (storefront)

## Tech Stack

- **Package manager**: pnpm 10 (pnpm-workspace.yaml defines `apps/*` + `packages/*`)
- **Frontend**: Next.js 15, React 19, TypeScript 5.8
- **Backend**: Supabase Postgres + Cloudflare R2
- **Database**: Supabase Postgres (tables: categories, products, stories)
- **Storage**: Cloudflare R2 for images
- **Deployment**: Vercel (storefront)
- **Styling**: inline styles (no CSS framework configured yet; `cn()` helper exists for future Tailwind adoption)

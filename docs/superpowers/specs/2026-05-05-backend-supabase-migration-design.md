# Backend Migration: Medusa → Next.js + Supabase + Cloudflare R2

Date: 2026-05-05
Status: Approved for implementation

## 1. Summary

Replace the Medusa v2 backend skeleton with a simpler architecture: Supabase Postgres for data, Cloudflare R2 for images, Next.js Server Components + Supabase JS client for data access. Remove `apps/backend/` entirely.

## 2. Architecture

```
Cloudflare R2 (images)      Supabase Postgres (data)
      │                           │
      ▼                           ▼
┌─────────────────────────────────────┐
│  Next.js Server Components           │
│  lib/supabase.ts (client singleton)  │
│  lib/store-content.ts (Supabase q)   │
│  Pages / Components (unchanged API)  │
└─────────────────────────────────────┘
```

- Storefront code stays in `apps/storefront/`
- `lib/store-content.ts` keeps same exported functions, switches internals from mock arrays to Supabase queries
- All page components remain unchanged
- Images uploaded to Cloudflare R2, URLs stored in Supabase

## 3. Database Schema (Supabase Postgres)

Three core tables:

**categories** — product categories
- `handle` TEXT PRIMARY KEY
- `title` TEXT NOT NULL
- `eyebrow` TEXT, `description` TEXT, `guidance` TEXT
- `image` TEXT (R2 URL)
- `ritual_cues` JSONB DEFAULT '[]'
- `faq` JSONB DEFAULT '[]'
- `story_handles` JSONB DEFAULT '[]'
- `sort_order` INT DEFAULT 0

**products** — individual products
- `handle` TEXT PRIMARY KEY
- `title` TEXT NOT NULL
- `category_handle` TEXT REFERENCES categories(handle)
- `price` NUMERIC(10,2), `summary` TEXT, `meaning` TEXT
- `image` TEXT (R2 URL), `image_alt` TEXT
- `craftsmanship` TEXT
- `materials` JSONB DEFAULT '[]'
- `placement` TEXT, `care` TEXT, `gift_note` TEXT
- `flags` JSONB DEFAULT '[]'
- `sort_order` INT DEFAULT 0

**stories** — guides and articles
- `handle` TEXT PRIMARY KEY
- `title` TEXT NOT NULL, `eyebrow` TEXT, `summary` TEXT
- `image` TEXT (R2 URL)
- `body` JSONB DEFAULT '[]'
- `related_category_handles` JSONB DEFAULT '[]'
- `created_at` TIMESTAMPTZ DEFAULT NOW()

Enable Row Level Security on all tables. Public read access, authenticated write access.

## 4. Admin Panel

Simple admin UI under `/admin` route in the storefront app:
- `/admin` — Supabase Auth login
- `/admin/products` — CRUD for products
- `/admin/categories` — edit categories
- `/admin/stories` — CRUD for stories
- `/admin/uploads` — upload images to R2 via presigned URLs

## 5. Deployment

### Supabase
- Create Supabase project
- Run migration SQL to create tables
- Seed initial data from current mock content
- Enable RLS policies

### Cloudflare R2
- Create R2 bucket
- Upload seed images
- Configure public access / custom domain

### Vercel
- Import Git repository
- Set environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_R2_PUBLIC_URL`, `NEXT_PUBLIC_SITE_URL`
- Deploy

## 6. Migration Steps

1. Set up Supabase project and run migrations
2. Set up Cloudflare R2 bucket and upload images
3. Add `@supabase/supabase-js` and `@supabase/ssr` dependencies
4. Create `lib/supabase.ts` client singleton
5. Rewrite `lib/store-content.ts` to query Supabase
6. Create admin pages under `/admin`
7. Remove `apps/backend/` directory
8. Update `CLAUDE.md` and documentation
9. Typecheck, build, test
10. Deploy

## 7. Out of Scope

- Payment processing (Stripe)
- Cart and checkout functionality
- Order management
- Email notifications

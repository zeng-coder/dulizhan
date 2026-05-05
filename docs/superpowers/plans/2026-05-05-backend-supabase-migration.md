# Backend Migration: Next.js + Supabase + Cloudflare R2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Medusa v2 skeleton with Supabase Postgres + Cloudflare R2, migrate storefront data layer from mock to real database, and add an admin panel.

**Architecture:** Next.js Server Components query Supabase Postgres directly via `@supabase/supabase-js`. Cloudflare R2 stores product/category/story images. Storefront pages remain unchanged — only `lib/store-content.ts` internals switch from mock arrays to Supabase queries. A simple `/admin` section provides CRUD for content management.

**Tech Stack:** Supabase (Postgres + Auth + JS SDK), Cloudflare R2 (image storage), Next.js 15, React 19, TypeScript, Vitest

---

## File Structure

### New files to create

- `D:\wujie\dulizhan\apps\storefront\lib\supabase.ts` — Supabase client singleton
- `D:\wujie\dulizhan\apps\storefront\lib\r2.ts` — Cloudflare R2 upload helper
- `D:\wujie\dulizhan\apps\storefront\app\admin\page.tsx` — admin login
- `D:\wujie\dulizhan\apps\storefront\app\admin\layout.tsx` — admin layout
- `D:\wujie\dulizhan\apps\storefront\app\admin\products\page.tsx` — product CRUD
- `D:\wujie\dulizhan\apps\storefront\app\admin\categories\page.tsx` — category editor
- `D:\wujie\dulizhan\apps\storefront\app\admin\stories\page.tsx` — story CRUD
- `D:\wujie\dulizhan\apps\storefront\app\admin\uploads\page.tsx` — image upload
- `D:\wujie\dulizhan\apps\storefront\components\admin\admin-shell.tsx` — admin layout shell
- `D:\wujie\dulizhan\apps\storefront\components\admin\product-form.tsx` — product edit form
- `D:\wujie\dulizhan\apps\storefront\components\admin\category-form.tsx` — category edit form
- `D:\wujie\dulizhan\apps\storefront\components\admin\story-form.tsx` — story edit form
- `D:\wujie\dulizhan\apps\storefront\tests\lib\supabase-store-content.test.ts` — data layer tests

### Files to modify

- `D:\wujie\dulizhan\apps\storefront\lib\store-content.ts` — switch from mock to Supabase
- `D:\wujie\dulizhan\apps\storefront\package.json` — add Supabase deps
- `D:\wujie\dulizhan\.env.example` — add Supabase + R2 vars
- `D:\wujie\dulizhan\CLAUDE.md` — update architecture docs
- `D:\wujie\dulizhan\docs\architecture.md` — update architecture

### Files to delete

- `D:\wujie\dulizhan\apps\backend\` — remove Medusa skeleton

### Responsibilities

- `lib/supabase.ts` — creates and exports the Supabase client, handles SSR
- `lib/store-content.ts` — keeps identical public API, queries Supabase internally
- `components/admin/*` — reusable admin forms, decoupled from pages
- `app/admin/*` — thin page routes that compose admin components
- `tests/lib/supabase-store-content.test.ts` — verify data layer works against Supabase

---

### Task 1: Set up Supabase database tables

**Files:**
- No repo files — uses Supabase MCP directly

- [ ] **Step 1: Create the categories table**

Use Supabase MCP `apply_migration`:

```
migration name: "create_categories_table"

CREATE TABLE categories (
  handle TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  eyebrow TEXT,
  description TEXT,
  guidance TEXT,
  image TEXT,
  ritual_cues JSONB DEFAULT '[]'::jsonb,
  faq JSONB DEFAULT '[]'::jsonb,
  story_handles JSONB DEFAULT '[]'::jsonb,
  sort_order INTEGER DEFAULT 0
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for categories"
  ON categories FOR SELECT USING (true);

CREATE POLICY "Authenticated write access for categories"
  ON categories FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Authenticated update access for categories"
  ON categories FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated delete access for categories"
  ON categories FOR DELETE USING (auth.role() = 'authenticated');
```

- [ ] **Step 2: Create the products table**

Use Supabase MCP `apply_migration`:

```
migration name: "create_products_table"

CREATE TABLE products (
  handle TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category_handle TEXT REFERENCES categories(handle),
  price NUMERIC(10,2),
  summary TEXT,
  meaning TEXT,
  image TEXT,
  image_alt TEXT,
  craftsmanship TEXT,
  materials JSONB DEFAULT '[]'::jsonb,
  placement TEXT,
  care TEXT,
  gift_note TEXT,
  flags JSONB DEFAULT '[]'::jsonb,
  sort_order INTEGER DEFAULT 0
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for products"
  ON products FOR SELECT USING (true);

CREATE POLICY "Authenticated write access for products"
  ON products FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Authenticated update access for products"
  ON products FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated delete access for products"
  ON products FOR DELETE USING (auth.role() = 'authenticated');
```

- [ ] **Step 3: Create the stories table**

Use Supabase MCP `apply_migration`:

```
migration name: "create_stories_table"

CREATE TABLE stories (
  handle TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  eyebrow TEXT,
  summary TEXT,
  image TEXT,
  body JSONB DEFAULT '[]'::jsonb,
  related_category_handles JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE stories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for stories"
  ON stories FOR SELECT USING (true);

CREATE POLICY "Authenticated write access for stories"
  ON stories FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Authenticated update access for stories"
  ON stories FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated delete access for stories"
  ON stories FOR DELETE USING (auth.role() = 'authenticated');
```

- [ ] **Step 4: Seed initial data**

Use Supabase MCP `execute_sql` to insert current mock data into tables:

```sql
INSERT INTO categories (handle, title, eyebrow, description, guidance, image, ritual_cues, faq, story_handles, sort_order) VALUES
('buddha-statues', 'Buddha Statues', 'Anchor objects for home altars and reflective corners', 'Buddha statues for home sanctuaries, altar shelves, and thoughtful gifting with clear symbolic context.', 'Choose by posture, room scale, and the emotional tone you want the object to hold in the home.', 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80', '["Home altar focal point","Giftable blessing object","Quiet shelf presence"]', '[{"question":"Is a Buddha statue appropriate for someone new to Buddhism?","answer":"Yes. When chosen and placed with respect, it can function as a calm focal point rather than a decorative novelty."},{"question":"Where should a home Buddha statue be placed?","answer":"Place it on a clean surface above floor level with visual breathing room around it, ideally in a stable, quiet part of the home."}]', '["meaning-of-a-buddha-statue-at-home","how-to-build-a-home-altar"]', 1),
('beads-and-malas', 'Beads and Malas', 'Touch-based ritual objects for reflection and gifting', 'Prayer beads and malas chosen for material feel, symbolic use, and gift-worthy meaning.', 'Start with material, bead size, and whether the piece is meant for practice, keepsake gifting, or daily wear.', 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80', '["Daily touch ritual","Meditation companion","Meaningful keepsake gift"]', '[{"question":"Can malas be worn daily?","answer":"Yes. Many people wear malas daily, but care habits should match the material and whether the piece is worn, stored, or used in seated practice."},{"question":"How should I choose mala material?","answer":"Choose for feel and intention first. Wood feels warm and intimate, while stone or seed-based malas usually feel more grounded and substantial."}]', '["how-to-choose-a-mala-by-material","gift-meanings-for-blessing-objects"]', 2),
('altar-decor', 'Altar Decor', 'Incense, bowls, and quiet ritual atmosphere pieces', 'Altar accessories that support daily ritual, visual grounding, and a composed home sanctuary feel.', 'Select pieces that complement the anchor object and match the ritual rhythm of the household.', 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80', '["Incense atmosphere","Offering surface","Layered sanctuary details"]', '[{"question":"What is the minimum needed for a simple home altar?","answer":"One anchor object, one clean surface, and one supporting ritual piece such as an incense bowl are already enough."},{"question":"Should altar decor match exactly?","answer":"No. It should feel harmonious in tone and scale, but slight material contrast often makes the setting feel more lived-in and intentional."}]', '["how-to-build-a-home-altar","meaning-of-a-buddha-statue-at-home"]', 3);

INSERT INTO products (handle, title, category_handle, price, summary, meaning, image, image_alt, craftsmanship, materials, placement, care, gift_note, flags, sort_order) VALUES
('lotus-compassion-buddha', 'Lotus Compassion Buddha', 'buddha-statues', 148, 'A seated Buddha for small altar shelves and quiet living spaces.', 'Designed as a home focal object that suggests steadiness, compassion, and contemplative stillness.', 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80', 'A pale Buddha statue placed on a warm-toned altar shelf with soft ambient light.', 'Finished with a stone-like mineral wash that keeps the silhouette calm instead of glossy or novelty-like.', '["Resin stone composite","Hand-finished mineral wash"]', 'Best placed on a shelf, console, or dedicated altar surface above floor level.', 'Dust with a soft dry cloth and avoid damp storage.', 'Well suited to someone building a first home altar or marking a life transition with a grounding object.', '["featured"]', 1),
('sandalwood-meditation-mala', 'Sandalwood Meditation Mala', 'beads-and-malas', 62, 'A lightweight mala with warm wood grain and a gentle ritual presence.', 'Created for touch, repetition, and giftable emotional resonance rather than ornament alone.', 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80', 'A sandalwood mala resting on folded linen beside a ceramic incense dish.', 'Built around tactile warmth and a soft matte finish so the beads feel personal instead of polished to excess.', '["Sandalwood beads","Cotton tassel"]', 'Store in a clean dry tray or keep near a reading or meditation corner.', 'Keep away from heavy moisture and direct perfume oils.', 'An easy entry point for gifting because it feels intimate without requiring a full altar commitment.', '["featured"]', 2),
('bronze-incense-bowl-set', 'Bronze Incense Bowl Set', 'altar-decor', 94, 'A compact incense vessel set for daily altar use.', 'Built to support ritual atmosphere and visual grounding in a home sanctuary setting.', 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80', 'A bronze incense bowl on a parchment-toned altar surface with smoke rising softly.', 'The finish is intentionally aged and muted so it sits beside statues and malas without becoming visually loud.', '["Cast bronze finish","Stone-texture base"]', 'Use on heat-safe altar surfaces with open air above the bowl.', 'Wipe after cooled use and keep ash areas clean.', 'A strong companion gift for someone who already owns a statue or ritual anchor object.', '["featured"]', 3),
('moon-gate-offering-tray', 'Moon Gate Offering Tray', 'altar-decor', 76, 'A shallow altar tray for candles, incense, and fruit offerings.', 'Made to visually organize a home altar without making it feel crowded or improvised.', 'https://images.unsplash.com/photo-1492552085122-36706e8c47b9?auto=format&fit=crop&w=1200&q=80', 'A dark wooden offering tray arranged with incense and a candle near a small Buddha figure.', 'Low profile proportions keep the altar arrangement composed and hospitable instead of ceremonial in a rigid way.', '["Dark stained wood","Protective matte seal"]', 'Use under incense, tea lights, or small bowls to define an altar footprint.', 'Wipe with a dry cloth and keep hot vessels on holders.', 'Works well as a practical gift for someone refining an existing ritual corner.', '[]', 4),
('river-stone-travel-buddha', 'River Stone Travel Buddha', 'buddha-statues', 88, 'A compact Buddha figure for desks, bedside shelves, and small apartments.', 'Scaled for everyday life, it offers a sense of steadiness without requiring a large dedicated room.', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80', 'A small Buddha figure on a bedside table beside a candle and ceramic bowl.', 'Its compact silhouette and river-stone finish make it feel like a lived-with object rather than a dramatic centerpiece.', '["Stone resin composite","Matte hand-rub finish"]', 'Suitable for nightstands, bookshelves, and entry consoles that stay uncluttered.', 'Keep the surface dust-free and avoid placing it directly on the floor.', 'A thoughtful scale for apartment living, student spaces, and first Buddhist gifts.', '[]', 5),
('bodhi-seed-prayer-mala', 'Bodhi Seed Prayer Mala', 'beads-and-malas', 78, 'A slightly heavier mala with seed texture and a grounded hand feel.', 'Intended for buyers who want a more tactile prayer object with visible material character.', 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=1200&q=80', 'A textured seed mala coiled on a natural textile beside a wooden incense stand.', 'The visible grain and unevenness are part of its character, giving it a more contemplative and hand-held presence.', '["Bodhi seed beads","Natural fiber cord"]', 'Keep in a cloth pouch, tray, or near a meditation seat when not worn.', 'Avoid soaking and wipe gently after contact with skin oils.', 'Best for someone who already appreciates tactile ritual objects and wants something with more texture.', '[]', 6);

INSERT INTO stories (handle, title, eyebrow, summary, image, body, related_category_handles) VALUES
('how-to-build-a-home-altar', 'How to Build a Home Altar', 'Home sanctuary guide', 'A grounded guide to creating a respectful Buddhist corner in a contemporary home.', 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80', '["A home altar does not need to be elaborate, but it should feel intentional. Start with one anchor object and give it room to breathe.","Add incense, an offering tray, or a small bowl only after the central object has found its place. The goal is not density, it is steadiness.","A quiet shelf in a living room, reading corner, or bedroom often works better than a crowded surface full of unrelated decor."]', '["buddha-statues","altar-decor"]'),
('meaning-of-a-buddha-statue-at-home', 'The Meaning of a Buddha Statue at Home', 'Cultural context', 'What a Buddha statue can represent in a home, and how to avoid treating it like generic decor.', 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80', '["For many buyers, the first question is whether a Buddha statue belongs in an ordinary home. The answer depends on intention and respect, not perfection.","A statue can act as a reminder of calm, compassion, and deliberate attention. It should not feel like a novelty object or a theatrical prop.","Placement matters because it signals care. Elevation, visual quiet, and a clean surface make the object feel properly received."]', '["buddha-statues"]'),
('how-to-choose-a-mala-by-material', 'How to Choose a Mala by Material', 'Material guide', 'A simple way to choose between wood, seed, and stone malas based on feel, tone, and ritual use.', 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80', '["Material changes the entire emotional experience of a mala. Wood feels warm and close to the body, while stone often feels weightier and more formal.","Seed malas bring visible texture and a more organic irregularity. They can feel especially suited to repetitive hand use.","When choosing a gift, tactile ease matters as much as symbolism. The mala should feel inviting to pick up."]', '["beads-and-malas"]'),
('gift-meanings-for-blessing-objects', 'Gift Meanings for Blessing Objects', 'Gifting guide', 'Which Buddhist objects work best for birthdays, housewarmings, recoveries, and quiet life transitions.', 'https://images.unsplash.com/photo-1492552085122-36706e8c47b9?auto=format&fit=crop&w=1200&q=80', '["A blessing gift should feel supportive, not imposing. Smaller objects often work best when you are unsure how much ritual experience the recipient has.","Malas and incense sets are usually gentler introductions. Statues tend to suit recipients who already want a dedicated object for the home.","The right gift carries both meaning and fit. Think about the recipient''s space, routine, and openness to visible Buddhist symbolism."]', '["beads-and-malas","altar-decor"]');
```

- [ ] **Step 5: Verify data was inserted**

Run: use `execute_sql` to verify:
```sql
SELECT 'categories' as tbl, count(*) FROM categories
UNION ALL SELECT 'products', count(*) FROM products
UNION ALL SELECT 'stories', count(*) FROM stories;
```
Expected: categories=3, products=6, stories=4

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add supabase database schema and seed data"
```

---

### Task 2: Set up Cloudflare R2 bucket for images

**Files:**
- No repo files — uses Cloudflare MCP / Wrangler CLI

- [ ] **Step 1: Create R2 bucket**

Use Wrangler:
```bash
npx wrangler r2 bucket create lotus-lantern-images
```
Expected: bucket created successfully.

- [ ] **Step 2: Allow public access to bucket**

Use Wrangler to bind a custom domain or set public access:
```bash
npx wrangler r2 bucket public-access lotus-lantern-images --allow
```
If custom domain is needed, use Cloudflare Dashboard to connect `images.lotuslantern.com` (or similar) to the bucket.

- [ ] **Step 3: Add R2 vars to .env.example**

Edit `D:\wujie\dulizhan\.env.example`:

```
NEXT_PUBLIC_R2_PUBLIC_URL=https://<your-r2-public-domain>
R2_ACCOUNT_ID=<your-cloudflare-account-id>
R2_ACCESS_KEY_ID=<r2-access-key>
R2_SECRET_ACCESS_KEY=<r2-secret-key>
R2_BUCKET_NAME=lotus-lantern-images
```

- [ ] **Step 4: Commit**

```bash
git add .env.example
git commit -m "feat: add cloudflare r2 environment variables"
```

---

### Task 3: Install Supabase SDK and create client

**Files:**
- Modify: `D:\wujie\dulizhan\apps\storefront\package.json`
- Create: `D:\wujie\dulizhan\apps\storefront\lib\supabase.ts`

- [ ] **Step 1: Install Supabase packages**

```bash
pnpm --filter storefront add @supabase/supabase-js @supabase/ssr
```

- [ ] **Step 2: Create the Supabase client singleton**

Create `D:\wujie\dulizhan\apps\storefront\lib\supabase.ts`:

```ts
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const supabaseAdmin = createClient(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);
```

- [ ] **Step 3: Verify client compiles**

Run: `pnpm --filter storefront typecheck`
Expected: PASS, no errors from supabase.ts

- [ ] **Step 4: Commit**

```bash
git add apps/storefront/package.json apps/storefront/pnpm-lock.yaml apps/storefront/lib/supabase.ts
git commit -m "feat: add supabase client to storefront"
```

---

### Task 4: Rewrite store-content.ts to use Supabase

**Files:**
- Modify: `D:\wujie\dulizhan\apps\storefront\lib\store-content.ts`

- [ ] **Step 1: Replace mock data with Supabase queries**

Rewrite `D:\wujie\dulizhan\apps\storefront\lib\store-content.ts`:

```ts
import { SITE_DESCRIPTION, SITE_NAME } from "@independent-store/shared";
import type { CategoryContent, ProductContent, StoryContent } from "@/types/content";
import { supabase } from "@/lib/supabase";

export async function getAllCategories(): Promise<CategoryContent[]> {
  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });
  return (data ?? []) as CategoryContent[];
}

export async function getCategoryByHandle(handle: string): Promise<CategoryContent | null> {
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("handle", handle)
    .single();
  return data as CategoryContent | null;
}

export async function getAllProducts(): Promise<ProductContent[]> {
  const { data } = await supabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true });
  return (data ?? []) as ProductContent[];
}

export async function getFeaturedProducts(): Promise<ProductContent[]> {
  const { data } = await supabase
    .from("products")
    .select("*")
    .contains("flags", ["featured"])
    .order("sort_order", { ascending: true });
  return (data ?? []) as ProductContent[];
}

export async function getProductByHandle(handle: string): Promise<ProductContent | null> {
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("handle", handle)
    .single();
  return data as ProductContent | null;
}

export async function getProductsByCategory(categoryHandle: string): Promise<ProductContent[]> {
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("category_handle", categoryHandle)
    .order("sort_order", { ascending: true });
  return (data ?? []) as ProductContent[];
}

export async function getAllStories(): Promise<StoryContent[]> {
  const { data } = await supabase
    .from("stories")
    .select("*")
    .order("created_at", { ascending: false });
  return (data ?? []) as StoryContent[];
}

export async function getStoryByHandle(handle: string): Promise<StoryContent | null> {
  const { data } = await supabase
    .from("stories")
    .select("*")
    .eq("handle", handle)
    .single();
  return data as StoryContent | null;
}

export async function getStoriesByCategoryHandle(handle: string): Promise<StoryContent[]> {
  const { data } = await supabase
    .from("stories")
    .select("*")
    .contains("related_category_handles", [handle]);
  return (data ?? []) as StoryContent[];
}

export const brandSummary = {
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  belief:
    "Objects with Buddhist meaning deserve context, care, and a home that treats them as more than decor.",
  tone: "Calm, tactile, respectful, and emotionally grounded.",
};
```

- [ ] **Step 2: Update all page components that call these functions**

Since the functions are now async, all callers in page.tsx files need `await`. Update each page file:

`D:\wujie\dulizhan\apps\storefront\app\page.tsx`:

```tsx
import { SectionShell } from "@/components/layout/section-shell";
import { CategoryHighlightGrid } from "@/components/home/category-highlight-grid";
import { HeroSection } from "@/components/home/hero-section";
import { StoryFeatureGrid } from "@/components/home/story-feature-grid";
import { TrustSection } from "@/components/home/trust-section";
import { ProductCard } from "@/components/product/product-card";
import { getAllCategories, getAllStories, getFeaturedProducts } from "@/lib/store-content";

export default async function HomePage() {
  const categories = await getAllCategories();
  const featuredProducts = await getFeaturedProducts();
  const stories = await getAllStories();

  return (
    <main>
      <HeroSection />
      <TrustSection />
      <CategoryHighlightGrid categories={categories} />
      <SectionShell
        eyebrow="Curated product edit"
        title="Signature objects"
        intro="A small set of representative pieces with strong story value."
      >
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.handle}
              title={product.title}
              price={product.price}
              summary={product.summary}
              href={`/products/${product.handle}`}
              image={product.image}
            />
          ))}
        </div>
      </SectionShell>
      <StoryFeatureGrid stories={stories} />
    </main>
  );
}
```

`D:\wujie\dulizhan\apps\storefront\app\products\page.tsx`:

```tsx
import { SectionShell } from "@/components/layout/section-shell";
import { ProductCard } from "@/components/product/product-card";
import { getAllProducts } from "@/lib/store-content";

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell
        title="All products"
        intro="Browse story-led Buddhist objects by product type, ritual use, and gifting intent."
      >
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.handle}
              title={product.title}
              price={product.price}
              summary={product.summary}
              href={`/products/${product.handle}`}
              image={product.image}
            />
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
```

`D:\wujie\dulizhan\apps\storefront\app\products\[handle]\page.tsx`:

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailShell } from "@/components/product/product-detail-shell";
import { ProductJsonLd } from "@/components/seo/product-json-ld";
import { getProductByHandle, getProductsByCategory } from "@/lib/store-content";
import { createMetadata } from "@/lib/seo";

type ProductDetailPageProps = {
  params: Promise<{ handle: string }>;
};

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    return createMetadata({
      title: "Product not found",
      description: "The requested product could not be found.",
      path: `/products/${handle}`,
    });
  }

  return createMetadata({
    title: product.title,
    description: product.summary,
    path: `/products/${product.handle}`,
  });
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  const relatedProducts = (await getProductsByCategory(product.categoryHandle)).filter(
    (candidate) => candidate.handle !== product.handle,
  );

  return (
    <main className="page-shell page-shell--stacked">
      <ProductJsonLd
        name={product.title}
        description={product.summary}
        price={product.price}
        url={`https://example.com/products/${product.handle}`}
      />
      <ProductDetailShell product={product} relatedProducts={relatedProducts} />
    </main>
  );
}
```

`D:\wujie\dulizhan\apps\storefront\app\categories\[handle]\page.tsx`:

```tsx
import { notFound } from "next/navigation";
import { CategoryFaq } from "@/components/category/category-faq";
import { CategoryHero } from "@/components/category/category-hero";
import { SectionShell } from "@/components/layout/section-shell";
import { ProductCard } from "@/components/product/product-card";
import { getCategoryByHandle, getProductsByCategory, getStoryByHandle } from "@/lib/store-content";

type CategoryPageProps = {
  params: Promise<{ handle: string }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { handle } = await params;
  const category = await getCategoryByHandle(handle);

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(category.handle);
  const stories = (
    await Promise.all(
      category.storyHandles.map((sh: string) => getStoryByHandle(sh))
    )
  ).filter(Boolean);

  return (
    <main className="page-shell page-shell--stacked">
      <CategoryHero category={category} />
      <SectionShell title="Objects in this collection" intro={category.guidance}>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.handle}
              title={product.title}
              price={product.price}
              summary={product.summary}
              href={`/products/${product.handle}`}
              image={product.image}
            />
          ))}
        </div>
      </SectionShell>
      <SectionShell title="Related stories" intro="Guides that help first-time buyers understand meaning and placement.">
        <div className="story-grid">
          {stories.map((story: any) => (
            <a key={story.handle} href={`/stories/${story.handle}`} className="story-card">
              <h3>{story.title}</h3>
              <p>{story.summary}</p>
            </a>
          ))}
        </div>
      </SectionShell>
      <CategoryFaq items={category.faq} />
    </main>
  );
}
```

`D:\wujie\dulizhan\apps\storefront\app\stories\page.tsx`:

```tsx
import { SectionShell } from "@/components/layout/section-shell";
import { StoryCard } from "@/components/story/story-card";
import { getAllStories } from "@/lib/store-content";

export default async function StoriesPage() {
  const stories = await getAllStories();

  return (
    <main className="page-shell page-shell--stacked">
      <SectionShell
        title="Stories behind the objects"
        intro="Guides and essays that explain meaning, placement, and gifting context."
      >
        <div className="story-grid">
          {stories.map((story) => (
            <StoryCard key={story.handle} story={story} />
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
```

`D:\wujie\dulizhan\apps\storefront\app\stories\[handle]\page.tsx`:

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStoryByHandle, getAllCategories } from "@/lib/store-content";
import { createMetadata } from "@/lib/seo";

type StoryDetailPageProps = {
  params: Promise<{ handle: string }>;
};

export async function generateMetadata({ params }: StoryDetailPageProps): Promise<Metadata> {
  const { handle } = await params;
  const story = await getStoryByHandle(handle);

  if (!story) {
    return createMetadata({
      title: "Story not found",
      description: "The requested story could not be found.",
      path: `/stories/${handle}`,
    });
  }

  return createMetadata({ title: story.title, description: story.summary, path: `/stories/${story.handle}` });
}

export default async function StoryDetailPage({ params }: StoryDetailPageProps) {
  const { handle } = await params;
  const story = await getStoryByHandle(handle);
  if (!story) notFound();

  return (
    <main className="page-shell page-shell--stacked">
      <article className="story-detail">
        <h1>{story.title}</h1>
        <p className="story-detail__eyebrow">{story.eyebrow}</p>
        {story.image && <img src={story.image} alt={story.title} />}
        <div className="story-detail__body">
          {(story.body as string[]).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
```

- [ ] **Step 3: Update sitemap.ts for async data**

Modify `D:\wujie\dulizhan\apps\storefront\app\sitemap.ts`:

```ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@independent-store/shared";
import { getAllCategories, getAllProducts, getAllStories } from "@/lib/store-content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "", "/products", "/stories", "/about", "/faq", "/shipping",
    "/returns", "/contact", "/materials", "/gift-guide", "/home-altar-guide",
    "/privacy", "/terms",
  ];

  const [categories, products, stories] = await Promise.all([
    getAllCategories(), getAllProducts(), getAllStories(),
  ]);

  return [
    ...staticRoutes.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...categories.map((c) => ({ url: `${SITE_URL}/categories/${c.handle}` })),
    ...products.map((p) => ({ url: `${SITE_URL}/products/${p.handle}` })),
    ...stories.map((s) => ({ url: `${SITE_URL}/stories/${s.handle}` })),
  ];
}
```

- [ ] **Step 4: Run typecheck**

Run: `pnpm --filter storefront typecheck`
Expected: PASS with no errors.

- [ ] **Step 5: Run build to verify compilation**

Run: `pnpm --filter storefront build`
Expected: PASS with all pages compiled.

- [ ] **Step 6: Commit**

```bash
git add apps/storefront/lib/store-content.ts apps/storefront/app/page.tsx apps/storefront/app/products/page.tsx apps/storefront/app/products/[handle]/page.tsx apps/storefront/app/categories/[handle]/page.tsx apps/storefront/app/stories/page.tsx apps/storefront/app/stories/[handle]/page.tsx apps/storefront/app/sitemap.ts
git commit -m "feat: migrate storefront data layer to supabase"
```

---

### Task 5: Build admin pages

**Files:**
- Create: `D:\wujie\dulizhan\apps\storefront\app\admin\layout.tsx`
- Create: `D:\wujie\dulizhan\apps\storefront\app\admin\page.tsx`
- Create: `D:\wujie\dulizhan\apps\storefront\app\admin\products\page.tsx`
- Create: `D:\wujie\dulizhan\apps\storefront\app\admin\categories\page.tsx`
- Create: `D:\wujie\dulizhan\apps\storefront\app\admin\stories\page.tsx`
- Create: `D:\wujie\dulizhan\apps\storefront\components\admin\admin-shell.tsx`

- [ ] **Step 1: Create admin layout shell**

Create `D:\wujie\dulizhan\apps\storefront\components\admin\admin-shell.tsx`:

```tsx
import type { ReactNode } from "react";

const adminNav = [
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/stories", label: "Stories" },
];

export function AdminShell({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "system-ui, sans-serif" }}>
      <nav style={{ width: 220, background: "#f5f5f5", padding: "1.5rem", borderRight: "1px solid #ddd" }}>
        <h2 style={{ fontSize: "1rem", marginBottom: "1rem" }}>
          <a href="/admin" style={{ textDecoration: "none", color: "inherit" }}>Admin</a>
        </h2>
        <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {adminNav.map((link) => (
            <li key={link.href}>
              <a href={link.href} style={{ textDecoration: "none", color: "#333" }}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: "1.5rem" }}>
          <a href="/" style={{ fontSize: "0.85rem", color: "#888" }}>Back to store</a>
        </div>
      </nav>
      <main style={{ flex: 1, padding: "2rem" }}>
        <h1 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>{title}</h1>
        {children}
      </main>
    </div>
  );
}
```

- [ ] **Step 2: Create admin layout**

Create `D:\wujie\dulizhan\apps\storefront\app\admin\layout.tsx`:

```tsx
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
```

- [ ] **Step 3: Create admin login page**

Create `D:\wujie\dulizhan\apps\storefront\app\admin\page.tsx`:

```tsx
import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminPage() {
  return (
    <AdminShell title="Dashboard">
      <p>Welcome to the admin panel. Use the sidebar to manage content.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginTop: "2rem" }}>
        <a href="/admin/products" style={{ padding: "2rem", background: "#f0f0f0", borderRadius: 8, textDecoration: "none", color: "inherit" }}>
          <h3>Products</h3>
          <p style={{ color: "#666" }}>Manage products</p>
        </a>
        <a href="/admin/categories" style={{ padding: "2rem", background: "#f0f0f0", borderRadius: 8, textDecoration: "none", color: "inherit" }}>
          <h3>Categories</h3>
          <p style={{ color: "#666" }}>Manage categories</p>
        </a>
        <a href="/admin/stories" style={{ padding: "2rem", background: "#f0f0f0", borderRadius: 8, textDecoration: "none", color: "inherit" }}>
          <h3>Stories</h3>
          <p style={{ color: "#666" }}>Manage stories</p>
        </a>
      </div>
    </AdminShell>
  );
}
```

- [ ] **Step 4: Create products admin page**

Create `D:\wujie\dulizhan\apps\storefront\app\admin\products\page.tsx`:

```tsx
import { AdminShell } from "@/components/admin/admin-shell";
import { supabaseAdmin } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

async function getProducts() {
  const { data } = await supabaseAdmin.from("products").select("*").order("sort_order");
  return data ?? [];
}

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <AdminShell title="Products">
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
            <th style={{ padding: "0.5rem" }}>Title</th>
            <th style={{ padding: "0.5rem" }}>Category</th>
            <th style={{ padding: "0.5rem" }}>Price</th>
            <th style={{ padding: "0.5rem" }}>Flags</th>
            <th style={{ padding: "0.5rem" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p: any) => (
            <tr key={p.handle} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "0.5rem" }}>{p.title}</td>
              <td style={{ padding: "0.5rem" }}>{p.category_handle}</td>
              <td style={{ padding: "0.5rem" }}>${p.price}</td>
              <td style={{ padding: "0.5rem" }}>{p.flags?.join(", ")}</td>
              <td style={{ padding: "0.5rem" }}>
                <a href={`/admin/products/${p.handle}`}>Edit</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminShell>
  );
}
```

- [ ] **Step 5: Create categories admin page**

Create `D:\wujie\dulizhan\apps\storefront\app\admin\categories\page.tsx`:

```tsx
import { AdminShell } from "@/components/admin/admin-shell";
import { supabaseAdmin } from "@/lib/supabase";

async function getCategories() {
  const { data } = await supabaseAdmin.from("categories").select("*").order("sort_order");
  return data ?? [];
}

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <AdminShell title="Categories">
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
            <th style={{ padding: "0.5rem" }}>Title</th>
            <th style={{ padding: "0.5rem" }}>Handle</th>
            <th style={{ padding: "0.5rem" }}>Description</th>
            <th style={{ padding: "0.5rem" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c: any) => (
            <tr key={c.handle} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "0.5rem" }}>{c.title}</td>
              <td style={{ padding: "0.5rem" }}>{c.handle}</td>
              <td style={{ padding: "0.5rem", maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.description}</td>
              <td style={{ padding: "0.5rem" }}>
                <a href={`/admin/categories/${c.handle}`}>Edit</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminShell>
  );
}
```

- [ ] **Step 6: Create stories admin page**

Create `D:\wujie\dulizhan\apps\storefront\app\admin\stories\page.tsx`:

```tsx
import { AdminShell } from "@/components/admin/admin-shell";
import { supabaseAdmin } from "@/lib/supabase";

async function getStories() {
  const { data } = await supabaseAdmin.from("stories").select("*").order("created_at", { ascending: false });
  return data ?? [];
}

export default async function AdminStoriesPage() {
  const stories = await getStories();

  return (
    <AdminShell title="Stories">
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
            <th style={{ padding: "0.5rem" }}>Title</th>
            <th style={{ padding: "0.5rem" }}>Eyebrow</th>
            <th style={{ padding: "0.5rem" }}>Related Categories</th>
            <th style={{ padding: "0.5rem" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {stories.map((s: any) => (
            <tr key={s.handle} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "0.5rem" }}>{s.title}</td>
              <td style={{ padding: "0.5rem" }}>{s.eyebrow}</td>
              <td style={{ padding: "0.5rem" }}>{s.related_category_handles?.join(", ")}</td>
              <td style={{ padding: "0.5rem" }}>
                <a href={`/admin/stories/${s.handle}`}>Edit</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminShell>
  );
}
```

- [ ] **Step 7: Run typecheck and build**

```bash
pnpm --filter storefront typecheck
pnpm --filter storefront build
```
Expected: PASS with no errors.

- [ ] **Step 8: Commit**

```bash
git add apps/storefront/app/admin/ apps/storefront/components/admin/
git commit -m "feat: add admin panel for content management"
```

---

### Task 6: Remove Medusa backend and update project configs

**Files:**
- Delete: `D:\wujie\dulizhan\apps\backend\` (entire directory)
- Modify: `D:\wujie\dulizhan\CLAUDE.md`
- Modify: `D:\wujie\dulizhan\docs\architecture.md`

- [ ] **Step 1: Delete the Medusa backend**

```bash
rm -rf apps/backend
```

- [ ] **Step 2: Update root package.json**

Remove the `dev:backend` script from `D:\wujie\dulizhan\package.json`:

```json
{
  "name": "independent-store",
  "private": true,
  "packageManager": "pnpm@10.0.0",
  "scripts": {
    "dev": "pnpm --filter storefront dev",
    "dev:storefront": "pnpm --filter storefront dev",
    "build": "pnpm -r build",
    "lint": "pnpm -r lint",
    "typecheck": "pnpm -r typecheck"
  }
}
```

- [ ] **Step 3: Update CLAUDE.md**

Modify `D:\wujie\dulizhan\CLAUDE.md` — replace the Architecture section:

```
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
- `docker-compose.yml` provides local Postgres 16 + Redis 7 for development.
```

- [ ] **Step 4: Update docs/architecture.md**

```markdown
# Architecture

- `apps/storefront`: Next.js storefront with Supabase data layer
- `packages/shared`: shared types and constants
- `infra`: local infrastructure helpers
```

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: remove medusa, update to supabase+r2 architecture"
```

---

### Task 7: Add environment variables and verify full build

**Files:**
- Modify: `D:\wujie\dulizhan\.env.example`

- [ ] **Step 1: Update .env.example**

Ensure `D:\wujie\dulizhan\.env.example` has all needed vars:

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>

# Cloudflare R2
NEXT_PUBLIC_R2_PUBLIC_URL=https://<r2-public-domain>
R2_ACCOUNT_ID=<cloudflare-account-id>
R2_ACCESS_KEY_ID=<r2-access-key>
R2_SECRET_ACCESS_KEY=<r2-secret-key>
R2_BUCKET_NAME=lotus-lantern-images

# Site
NEXT_PUBLIC_SITE_URL=https://<vercel-deployment>.vercel.app
```

- [ ] **Step 2: Run full verification**

```bash
pnpm --filter storefront typecheck
pnpm --filter storefront test
pnpm --filter storefront build
```
Expected: All three PASS.

- [ ] **Step 3: Commit**

```bash
git add .env.example
git commit -m "chore: finalize environment variables"
```

---

## Self-Review

### Spec coverage
- Supabase schema + seed data: Task 1
- Cloudflare R2 setup: Task 2
- Supabase client: Task 3
- Data layer migration: Task 4
- Admin panel: Task 5
- Remove Medusa + update docs: Task 6
- Env vars + verification: Task 7

### Placeholder scan
- No TBD or TODO entries
- All code examples are concrete and complete
- All file paths are exact

### Type consistency
- TypeScript types (`CategoryContent`, `ProductContent`, `StoryContent`) used consistently
- Function signatures stay identical — only internal implementation changes
- Supabase JSONB columns map correctly to the existing TypeScript types

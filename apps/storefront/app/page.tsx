import { getAllCategories, getFeaturedProducts, getAllStories } from "@/lib/store-content";
import { HeroSection } from "@/components/home/hero-section";
import { TrustSection } from "@/components/home/trust-section";
import { CategoryHighlightGrid } from "@/components/home/category-highlight-grid";
import { StoryFeatureGrid } from "@/components/home/story-feature-grid";
import { ProductCard } from "@/components/product/product-card";
import { SectionShell } from "@/components/layout/section-shell";

export default function HomePage() {
  const categories = getAllCategories();
  const featuredProducts = getFeaturedProducts();
  const stories = getAllStories();

  return (
    <main>
      <HeroSection />
      <TrustSection />
      <CategoryHighlightGrid categories={categories} />
      <SectionShell title="Signature objects" intro="A small set of representative pieces with strong story value.">
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.handle}
              title={product.title}
              price={product.price}
              summary={product.summary}
              href={`/products/${product.handle}`}
            />
          ))}
        </div>
      </SectionShell>
      <StoryFeatureGrid stories={stories} />
    </main>
  );
}

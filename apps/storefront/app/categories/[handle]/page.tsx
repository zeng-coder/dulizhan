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
  const category = getCategoryByHandle(handle);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(category.handle);
  const stories = category.storyHandles
    .map((storyHandle) => getStoryByHandle(storyHandle))
    .filter(Boolean);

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
            />
          ))}
        </div>
      </SectionShell>
      <SectionShell title="Related stories" intro="Guides that help first-time buyers understand meaning and placement.">
        <div className="story-grid">
          {stories.map((story) => (
            <a key={story!.handle} href={`/stories/${story!.handle}`} className="story-card">
              <h3>{story!.title}</h3>
              <p>{story!.summary}</p>
            </a>
          ))}
        </div>
      </SectionShell>
      <CategoryFaq items={category.faq} />
    </main>
  );
}

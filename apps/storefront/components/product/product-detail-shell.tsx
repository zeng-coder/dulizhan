import type { ProductContent } from "@/types/content";
import { ProductCard } from "@/components/product/product-card";
import { ProductStoryPanel } from "@/components/product/product-story-panel";
import { SectionShell } from "@/components/layout/section-shell";

type ProductDetailShellProps = {
  product: ProductContent;
  relatedProducts: ProductContent[];
};

export function ProductDetailShell({ product, relatedProducts }: ProductDetailShellProps) {
  return (
    <>
      <section className="product-hero">
        <p className="product-hero__eyebrow">Story-led object</p>
        <h1>{product.title}</h1>
        <p className="product-hero__summary">{product.summary}</p>
        <p className="product-hero__price">{product.price}</p>
      </section>

      <ProductStoryPanel meaning={product.meaning} />

      <SectionShell title="Materials and craftsmanship">
        <ul>
          {product.materials.map((material) => (
            <li key={material}>{material}</li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Placement guidance">
        <p>{product.placement}</p>
      </SectionShell>

      <SectionShell title="Care">
        <p>{product.care}</p>
      </SectionShell>

      {relatedProducts.length > 0 ? (
        <SectionShell title="Related objects">
          <div className="product-grid">
            {relatedProducts.map((related) => (
              <ProductCard
                key={related.handle}
                title={related.title}
                price={related.price}
                summary={related.summary}
                href={`/products/${related.handle}`}
              />
            ))}
          </div>
        </SectionShell>
      ) : null}
    </>
  );
}

import { SectionShell } from "@/components/layout/section-shell";
import { ProductCard } from "@/components/product/product-card";
import { getAllProducts } from "@/lib/store-content";

export default function ProductsPage() {
  const products = getAllProducts();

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
            />
          ))}
        </div>
      </SectionShell>
    </main>
  );
}

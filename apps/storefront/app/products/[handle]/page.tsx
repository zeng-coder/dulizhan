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
  const product = getProductByHandle(handle);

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
  const product = getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  const relatedProducts = getProductsByCategory(product.categoryHandle).filter(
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

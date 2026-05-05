import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductJsonLd } from "@/components/seo/product-json-ld";

describe("ProductJsonLd", () => {
  it("renders structured data for a product", () => {
    const { container } = render(
      <ProductJsonLd
        name="Lotus Compassion Buddha"
        description="A seated Buddha for small altar shelves."
        price="$148"
        url="https://example.com/products/lotus-compassion-buddha"
      />,
    );

    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();

    const parsed = JSON.parse(script!.textContent!);
    expect(parsed["@type"]).toBe("Product");
    expect(parsed.name).toBe("Lotus Compassion Buddha");
    expect(parsed.offers.price).toBe("148");
  });
});

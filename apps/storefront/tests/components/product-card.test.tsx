import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductCard } from "@/components/product/product-card";

describe("ProductCard", () => {
  it("renders story-first commerce cues", () => {
    render(
      <ProductCard
        title="Lotus Compassion Buddha"
        price="$148"
        summary="A seated Buddha for small altar shelves."
        href="/products/lotus-compassion-buddha"
      />,
    );

    expect(screen.getByRole("link", { name: /Lotus Compassion Buddha/i })).toHaveAttribute(
      "href",
      "/products/lotus-compassion-buddha",
    );
    expect(screen.getByText(/small altar shelves/i)).toBeInTheDocument();
  });
});

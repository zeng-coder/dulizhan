import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProductDetailPage from "@/app/products/[handle]/page";

describe("ProductDetailPage", () => {
  it("renders story-first product content", async () => {
    const ui = await ProductDetailPage({
      params: Promise.resolve({ handle: "lotus-compassion-buddha" }),
    });

    render(ui);
    expect(screen.getByRole("heading", { name: /Lotus Compassion Buddha/i })).toBeInTheDocument();
    expect(screen.getByText(/Designed as a home focal object/i)).toBeInTheDocument();
    expect(screen.getByText(/Materials and craftsmanship/i)).toBeInTheDocument();
  });
});

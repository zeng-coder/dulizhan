import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CategoryPage from "@/app/categories/[handle]/page";

describe("CategoryPage", () => {
  it("renders category meaning, products, and FAQ content", async () => {
    const ui = await CategoryPage({
      params: Promise.resolve({ handle: "buddha-statues" }),
    });

    render(ui);
    expect(screen.getByRole("heading", { name: /Buddha Statues/i })).toBeInTheDocument();
    expect(screen.getByText(/Anchor objects for home altars/i)).toBeInTheDocument();
    expect(screen.getByText(/Is a Buddha statue appropriate/i)).toBeInTheDocument();
  });
});

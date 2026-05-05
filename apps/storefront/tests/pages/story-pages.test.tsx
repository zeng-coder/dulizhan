import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StoriesPage from "@/app/stories/page";

describe("StoriesPage", () => {
  it("renders story index content for internal linking", () => {
    render(<StoriesPage />);
    expect(screen.getByRole("heading", { name: /Stories behind the objects/i })).toBeInTheDocument();
    expect(screen.getByText(/How to Build a Home Altar/i)).toBeInTheDocument();
  });
});

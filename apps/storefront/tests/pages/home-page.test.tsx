import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders the Buddhist brand-trust homepage sections", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { name: /Buddhist objects for calm, sacred homes/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Shop by object type/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Stories behind the objects/i })).toBeInTheDocument();
  });
});

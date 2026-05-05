import { describe, expect, it } from "vitest";
import {
  getCategoryByHandle,
  getFeaturedProducts,
  getProductByHandle,
  getStoryByHandle,
} from "@/lib/store-content";

describe("store content", () => {
  it("returns the key storefront entities", () => {
    expect(getCategoryByHandle("buddha-statues")?.title).toBe("Buddha Statues");
    expect(getProductByHandle("lotus-compassion-buddha")?.categoryHandle).toBe("buddha-statues");
    expect(getStoryByHandle("how-to-build-a-home-altar")?.title).toContain("Home Altar");
    expect(getFeaturedProducts()).toHaveLength(3);
  });
});

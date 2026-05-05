import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("SEO route outputs", () => {
  it("includes key commerce and story routes", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(urls).toContain("https://example.com");
    expect(urls).toContain("https://example.com/stories");
    expect(urls).toContain("https://example.com/categories/buddha-statues");

    const robotRules = robots();
    expect(robotRules.sitemap).toBe("https://example.com/sitemap.xml");
  });
});

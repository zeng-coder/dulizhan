import type { MetadataRoute } from "next";
import { SITE_URL } from "@independent-store/shared";
import { getAllCategories, getAllProducts, getAllStories } from "@/lib/store-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/stories",
    "/about",
    "/faq",
    "/shipping",
    "/returns",
    "/contact",
    "/materials",
    "/gift-guide",
    "/home-altar-guide",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticRoutes.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...getAllCategories().map((category) => ({ url: `${SITE_URL}/categories/${category.handle}` })),
    ...getAllProducts().map((product) => ({ url: `${SITE_URL}/products/${product.handle}` })),
    ...getAllStories().map((story) => ({ url: `${SITE_URL}/stories/${story.handle}` })),
  ];
}

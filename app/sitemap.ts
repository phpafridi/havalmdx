import type { MetadataRoute } from "next";
import { models } from "@/lib/models";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/models", priority: 0.9 },
    { path: "/test-drive", priority: 0.8 },
    { path: "/book-now", priority: 0.8 },
    { path: "/after-sales", priority: 0.7 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p.path}`, changeFrequency: "weekly" as const, priority: p.priority })),
    ...models.map((m) => ({
      url: `${site.url}/models/${m.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: [`${site.url}${m.hero}`],
    })),
  ];
}

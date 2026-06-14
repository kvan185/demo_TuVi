import type { MetadataRoute } from "next";
import { categories, forumThreads, navGroups, posts, staticRoutes } from "./data";

const baseUrl = "https://tuvi.vn";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>([
    ...staticRoutes,
    ...categories.map((item) => item.href),
    ...posts.map((item) => item.href),
    ...forumThreads.map((item) => item.href),
    ...navGroups.map((item) => item.href),
    ...navGroups.flatMap((item) => item.links.map((link) => link.href))
  ]);

  return Array.from(paths).map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date("2026-06-10"),
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.7
  }));
}

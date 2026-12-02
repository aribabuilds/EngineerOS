import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const routes = [
  { path: "/", priority: 1 },
  { path: "/work/vountain", priority: 0.9 },
  { path: "/work/offer-compare", priority: 0.9 },
  { path: "/demo/briefpilot", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/impressum", priority: 0.2 },
  { path: "/datenschutz", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path === "/" ? "/" : r.path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}

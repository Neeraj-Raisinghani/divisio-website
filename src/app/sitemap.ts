import type { MetadataRoute } from "next";
import fs from "node:fs";
import path from "node:path";

const BASE = "https://divisio.neerajraisinghani.com";
const SITE_DIR = path.join(process.cwd(), "src/app/(site)");

// Per-route overrides; anything not listed here falls back to the DEFAULT below.
// Keys are the public URL path (not the filesystem path).
const ROUTE_META: Record<string, { changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }> = {
  "/": { changeFrequency: "weekly", priority: 1.0 },
  "/product": { changeFrequency: "monthly", priority: 0.9 },
  "/use-cases": { changeFrequency: "monthly", priority: 0.8 },
  "/about": { changeFrequency: "monthly", priority: 0.6 },
  "/changelog": { changeFrequency: "weekly", priority: 0.5 },
  "/contact": { changeFrequency: "yearly", priority: 0.4 },
  "/faq": { changeFrequency: "monthly", priority: 0.4 },
  "/privacy": { changeFrequency: "yearly", priority: 0.2 },
};
const DEFAULT_META = { changeFrequency: "monthly" as const, priority: 0.8 };

// A route is excluded from the sitemap if its path or any ancestor segment is
// bracketed ([slug], (group)) or starts with an underscore/dot - those aren't
// public, static URLs a search engine should index.
function isPublicRoute(urlPath: string): boolean {
  return urlPath.split("/").every((segment) => segment === "" || /^[a-z0-9-]+$/i.test(segment));
}

function findPageRoutes(dir: string, base = ""): string[] {
  const routes: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      routes.push(...findPageRoutes(path.join(dir, entry.name), `${base}/${entry.name}`));
    } else if (entry.name === "page.tsx" || entry.name === "page.ts") {
      routes.push(base || "/");
    }
  }
  return routes;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = findPageRoutes(SITE_DIR).filter(isPublicRoute).sort();

  return routes.map((route) => {
    const meta = ROUTE_META[route] ?? DEFAULT_META;
    return {
      url: route === "/" ? BASE : `${BASE}${route}`,
      lastModified: now,
      changeFrequency: meta.changeFrequency,
      priority: meta.priority,
    };
  });
}

import type { MetadataRoute } from "next";
import { CATEGORIES, GAMES } from "@/data/games";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://kippo.example.com";

  const lastModified = new Date("2026-12-17");

  const staticRoutes = ["", "/about", "/privacy-policy", "/terms", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
    })
  );

  const categoryRoutes = CATEGORIES.map((cat) => ({
    url: `${baseUrl}/categories/${cat.toLowerCase()}`,
    lastModified,
  }));

  const gameRoutes = GAMES.map((game) => ({
    url: `${baseUrl}/games/${game.slug}`,
    lastModified,
  }));

  return [...staticRoutes, ...categoryRoutes, ...gameRoutes];
}

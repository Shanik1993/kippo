import gmFeed from "./gm-feed.json";

export type GameCategory =
  | "Action"
  | "Puzzle"
  | "Arcade"
  | "Racing"
  | "Sports"
  | "Strategy";

export type GameProvider =
  | "Built-in"
  | "GameDistribution"
  | "GameMonetize";

export interface Game {
  slug: string;
  title: string;
  category: GameCategory;
  tags: string[];
  description: string;
  instructions: string[];
  embedUrl: string;
  thumb?: string;
  provider: GameProvider;
  aspectRatio: "16/9" | "4/3";
  featured?: boolean;
  accentFrom: string;
  accentTo: string;
  icon: string;
  plays: string;
  rating: number;
}

export const CATEGORIES: GameCategory[] = [
  "Action",
  "Puzzle",
  "Arcade",
  "Racing",
  "Sports",
  "Strategy",
];

interface RawGmGame {
  id: string;
  title: string;
  description: string;
  instructions: string;
  url: string;
  category: string;
  tags: string;
  thumb: string;
  width: string;
  height: string;
}

const ACCENT_PALETTE: Array<[string, string]> = [
  ["#0ea5e9", "#2563eb"],
  ["#10b981", "#059669"],
  ["#f59e0b", "#d97706"],
  ["#ec4899", "#be185d"],
  ["#8b5cf6", "#6d28d9"],
  ["#ef4444", "#b91c1c"],
];

function mapCategory(raw: string): GameCategory {
  const c = raw.trim().toLowerCase();
  if (c === "racing") return "Racing";
  if (c === "puzzle") return "Puzzle";
  if (c === "sports") return "Sports";
  if (c === "shooting" || c === "adventure" || c === "3d" || c === "boys") {
    return "Action";
  }
  if (c === "strategy") return "Strategy";
  return "Arcade";
}

function toSlug(title: string, id: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base ? `${base}-${id}` : `game-${id}`;
}

function cleanText(text: string): string {
  return text
    .replace(/\buarr\b/g, "↑")
    .replace(/\bdarr\b/g, "↓")
    .replace(/\blarr\b/g, "←")
    .replace(/\brarr\b/g, "→")
    .replace(/\bndash\b/g, "–")
    .replace(/\s+/g, " ")
    .trim();
}

const seenIds = new Set<string>();
const GM_GAMES: Game[] = (gmFeed as RawGmGame[])
  .filter((raw) => {
    if (!raw.id || seenIds.has(raw.id)) return false;
    seenIds.add(raw.id);
    return true;
  })
  .map((raw, idx) => {
  const [accentFrom, accentTo] = ACCENT_PALETTE[idx % ACCENT_PALETTE.length];
  const w = Number(raw.width) || 16;
  const h = Number(raw.height) || 9;
  const ratio = w / h < 1.5 ? "4/3" : "16/9";
  const parsedTags = raw.tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 5);

  const instructionText = cleanText(raw.instructions || "");

  return {
    slug: toSlug(raw.title, raw.id),
    title: raw.title.trim(),
    category: mapCategory(raw.category),
    tags: parsedTags.length > 0 ? parsedTags : [raw.category],
    description: cleanText(raw.description),
    instructions: instructionText
      ? [instructionText]
      : ["Use mouse, touch, or keyboard controls as shown in-game."],
    embedUrl: raw.url,
    thumb: raw.thumb,
    provider: "GameMonetize",
    aspectRatio: ratio,
    featured: idx < 4,
    accentFrom,
    accentTo,
    icon: "🎮",
    plays: `${45 + ((idx * 17) % 180)}K`,
    rating: Number((4.4 + ((idx * 3) % 6) * 0.1).toFixed(1)),
  };
});

export const GAMES: Game[] = GM_GAMES;

export function getGameBySlug(slug: string): Game | undefined {
  return GAMES.find((game) => game.slug === slug);
}

export function getGamesByCategory(category: string): Game[] {
  return GAMES.filter(
    (game) => game.category.toLowerCase() === category.toLowerCase()
  );
}

export function getRelatedGames(current: Game, limit = 6): Game[] {
  const sameCategory = GAMES.filter(
    (g) => g.slug !== current.slug && g.category === current.category
  );
  const others = GAMES.filter(
    (g) => g.slug !== current.slug && g.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

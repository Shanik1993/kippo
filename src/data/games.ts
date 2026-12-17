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

const BUILTIN_GAMES: Game[] = [
  {
    slug: "neon-snake",
    title: "Neon Snake",
    category: "Arcade",
    tags: ["Classic", "Retro", "Single Player"],
    description:
      "Guide the glowing neon serpent across the grid, collect energy orbs to grow longer, and avoid crashing into walls or your own tail.",
    instructions: [
      "Use Arrow keys or WASD to steer the snake.",
      "Collect glowing orbs to score points and increase speed.",
      "Press Space to pause or restart after a crash.",
    ],
    embedUrl: "/games/snake.html",
    provider: "Built-in",
    aspectRatio: "16/9",
    accentFrom: "#10b981",
    accentTo: "#059669",
    icon: "🐍",
    plays: "128K",
    rating: 4.8,
  },
  {
    slug: "cyber-2048",
    title: "Cyber 2048",
    category: "Puzzle",
    tags: ["Math", "Brain", "Logic"],
    description:
      "Slide numbered tiles across the 4x4 board to merge matching powers of two and reach the coveted 2048 tile.",
    instructions: [
      "Use Arrow keys or WASD to slide all tiles in one direction.",
      "Matching numbers merge into their sum.",
      "Plan ahead so the board does not fill up.",
    ],
    embedUrl: "/games/2048.html",
    provider: "Built-in",
    aspectRatio: "16/9",
    accentFrom: "#f59e0b",
    accentTo: "#d97706",
    icon: "🔢",
    plays: "215K",
    rating: 4.9,
  },
  {
    slug: "brick-blitz",
    title: "Brick Blitz",
    category: "Arcade",
    tags: ["Breakout", "Fast-Paced", "Retro"],
    description:
      "Bounce the plasma ball off your paddle to shatter layers of neon bricks before you run out of lives.",
    instructions: [
      "Move your mouse or use Left/Right Arrow keys to control the paddle.",
      "Keep the ball in play and clear every brick on the stage.",
    ],
    embedUrl: "/games/brick-breaker.html",
    provider: "Built-in",
    aspectRatio: "16/9",
    accentFrom: "#ec4899",
    accentTo: "#be185d",
    icon: "🧱",
    plays: "94K",
    rating: 4.7,
  },
  {
    slug: "memory-matrix",
    title: "Memory Matrix",
    category: "Strategy",
    tags: ["Memory", "Cards", "Casual"],
    description:
      "Flip cards two at a time to uncover matching pairs in as few moves as possible.",
    instructions: [
      "Click or tap any two cards to flip them over.",
      "Match all 8 pairs to complete the round.",
    ],
    embedUrl: "/games/memory-match.html",
    provider: "Built-in",
    aspectRatio: "16/9",
    accentFrom: "#8b5cf6",
    accentTo: "#6d28d9",
    icon: "🃏",
    plays: "67K",
    rating: 4.6,
  },
  {
    slug: "sky-hopper",
    title: "Sky Hopper",
    category: "Action",
    tags: ["Endless", "Reflex", "Skill"],
    description:
      "Tap or press Space to keep your cyber glider airborne and weave cleanly through narrowing energy gates.",
    instructions: [
      "Click, tap, or press Space / Up Arrow to boost upward.",
      "Pass through the gaps between laser pillars.",
    ],
    embedUrl: "/games/sky-hopper.html",
    provider: "Built-in",
    aspectRatio: "16/9",
    accentFrom: "#06b6d4",
    accentTo: "#0284c7",
    icon: "🚀",
    plays: "182K",
    rating: 4.8,
  },
  {
    slug: "reflex-dash",
    title: "Reflex Dash",
    category: "Sports",
    tags: ["Speed", "Reaction", "Aim"],
    description:
      "Test your reaction time and precision by clicking targets before the 30-second timer runs out.",
    instructions: [
      "Click the glowing targets as fast as they appear.",
      "Score as high as possible in 30 seconds.",
    ],
    embedUrl: "/games/reflex-dash.html",
    provider: "Built-in",
    aspectRatio: "16/9",
    accentFrom: "#ef4444",
    accentTo: "#b91c1c",
    icon: "🎯",
    plays: "53K",
    rating: 4.5,
  },
];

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

export const GAMES: Game[] = [...GM_GAMES, ...BUILTIN_GAMES];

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

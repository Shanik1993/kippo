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
  /**
   * Embed URL for the game iframe.
   * For distribution networks, use their embed endpoint, e.g.:
   * - GameDistribution: https://html5.gamedistribution.com/<GAME_ID>/?gd_sdk_referrer_url=https://yourdomain.com/games/<slug>
   * - GameMonetize: https://html5.gamemonetize.co/<GAME_ID>/
   */
  embedUrl: string;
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

export const GAMES: Game[] = [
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
    featured: true,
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
    featured: true,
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
      "Press Space to launch the ball.",
    ],
    embedUrl: "/games/brick-breaker.html",
    provider: "Built-in",
    aspectRatio: "16/9",
    featured: true,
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
      "Try to beat your personal best move count.",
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
      "Each gate passed adds 1 point to your high score.",
    ],
    embedUrl: "/games/sky-hopper.html",
    provider: "Built-in",
    aspectRatio: "16/9",
    featured: true,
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
      "Consecutive hits build your combo multiplier.",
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
  // Example Distribution Network slots (currently wired to playable demos;
  // replace embedUrl with your GameDistribution or GameMonetize embed URL)
  {
    slug: "turbo-drift-2d",
    title: "Turbo Drift 2D",
    category: "Racing",
    tags: ["Cars", "Drift", "Arcade"],
    description:
      "Ready-to-connect Racing slot. Replace embedUrl with your GameDistribution or GameMonetize racing game ID.",
    instructions: [
      "Swap the embedUrl in src/data/games.ts with your distribution network URL.",
      "Currently loads the Sky Hopper demo so you can test the iframe player.",
    ],
    embedUrl: "/games/sky-hopper.html",
    provider: "GameDistribution",
    aspectRatio: "16/9",
    accentFrom: "#f97316",
    accentTo: "#c2410c",
    icon: "🏎️",
    plays: "140K",
    rating: 4.7,
  },
  {
    slug: "pixel-striker",
    title: "Pixel Striker",
    category: "Sports",
    tags: ["Soccer", "Penalty", "2D"],
    description:
      "Ready-to-connect Sports slot. Replace embedUrl with a licensed HTML5 sports game from your partner network.",
    instructions: [
      "Swap the embedUrl in src/data/games.ts with your GameMonetize or GameDistribution URL.",
      "Currently loads the Reflex Dash demo for instant testing.",
    ],
    embedUrl: "/games/reflex-dash.html",
    provider: "GameMonetize",
    aspectRatio: "16/9",
    accentFrom: "#22c55e",
    accentTo: "#15803d",
    icon: "⚽",
    plays: "88K",
    rating: 4.6,
  },
  {
    slug: "dungeon-tactics",
    title: "Dungeon Tactics",
    category: "Strategy",
    tags: ["Turn-Based", "RPG", "Grid"],
    description:
      "Ready-to-connect Strategy slot. Ideal for high-retention tactical HTML5 games from partner networks.",
    instructions: [
      "Swap the embedUrl in src/data/games.ts with your partner embed URL.",
      "Currently loads the Memory Matrix demo for instant testing.",
    ],
    embedUrl: "/games/memory-match.html",
    provider: "GameDistribution",
    aspectRatio: "16/9",
    accentFrom: "#6366f1",
    accentTo: "#4338ca",
    icon: "⚔️",
    plays: "76K",
    rating: 4.7,
  },
  {
    slug: "nitro-kart-rush",
    title: "Nitro Kart Rush",
    category: "Racing",
    tags: ["Kart", "Speed", "Championship"],
    description:
      "Ready-to-connect Kart Racing slot. Plug in a GameMonetize or GameDistribution URL to go live.",
    instructions: [
      "Swap the embedUrl in src/data/games.ts with your partner embed URL.",
      "Currently loads the Brick Blitz demo for instant testing.",
    ],
    embedUrl: "/games/brick-breaker.html",
    provider: "GameMonetize",
    aspectRatio: "16/9",
    accentFrom: "#14b8a6",
    accentTo: "#0f766e",
    icon: "🏁",
    plays: "112K",
    rating: 4.8,
  },
];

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

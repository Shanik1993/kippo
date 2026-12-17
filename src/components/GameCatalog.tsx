"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, type Game, type GameCategory } from "@/data/games";
import { GameCard } from "./GameCard";

interface GameCatalogProps {
  games: Game[];
}

export function GameCatalog({ games }: GameCatalogProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<GameCategory | "All">(
    "All"
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return games.filter((game) => {
      const matchesCat =
        selectedCategory === "All" || game.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        game.title.toLowerCase().includes(q) ||
        game.category.toLowerCase().includes(q) ||
        game.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [games, query, selectedCategory]);

  return (
    <section aria-labelledby="catalog-heading" className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0f214d]/80 p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-sm">
          <label
            htmlFor="game-search"
            className="mb-1.5 block text-sm font-semibold text-slate-200"
          >
            Search games
          </label>
          <input
            id="game-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try snake, 2048, racing..."
            className="w-full rounded-xl border border-white/15 bg-[#071330] px-3.5 py-2 text-sm text-white placeholder:text-slate-400"
          />
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap gap-2"
        >
          {(["All", ...CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-sky-400 text-slate-950"
                    : "bg-[#071330] text-slate-200 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 id="catalog-heading" className="text-xl font-extrabold text-white">
          {selectedCategory === "All"
            ? "All Games"
            : `${selectedCategory} Games`}
        </h2>
        <p className="text-sm text-slate-300" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "game" : "games"}
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="game-grid">
          {filtered.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-[#0f214d]/60 p-8 text-center">
          <p className="text-base font-semibold text-white">
            No games matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-3 rounded-xl bg-sky-400 px-4 py-2 text-sm font-bold text-slate-950"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { GameCard } from "@/components/GameCard";
import { CATEGORIES, getGamesByCategory } from "@/data/games";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.toLowerCase() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const matched = CATEGORIES.find(
    (c) => c.toLowerCase() === category.toLowerCase()
  );
  if (!matched) return { title: "Category Not Found" };

  return {
    title: `${matched} Games — Play Free Online`,
    description: `Browse and play the best free ${matched.toLowerCase()} HTML5 browser games on Kippo.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const matched = CATEGORIES.find(
    (c) => c.toLowerCase() === category.toLowerCase()
  );

  if (!matched) {
    notFound();
  }

  const games = getGamesByCategory(matched);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#0f214d]/80 p-6">
        <h1 className="text-2xl font-black text-white sm:text-3xl">
          {matched} Games
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          {games.length} instant-play {matched.toLowerCase()} titles available
          in your browser.
        </p>
      </div>

      <AdSlot slotId={`category-${matched.toLowerCase()}-top`} />

      <div className="game-grid">
        {games.map((game) => (
          <GameCard key={game.slug} game={game} />
        ))}
      </div>
    </div>
  );
}

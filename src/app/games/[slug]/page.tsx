import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { GameCard } from "@/components/GameCard";
import { GamePlayer } from "@/components/GamePlayer";
import { GameWalkthrough } from "@/components/GameWalkthrough";
import { GAMES, getGameBySlug, getRelatedGames } from "@/data/games";

export function generateStaticParams() {
  return GAMES.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return { title: "Game Not Found" };

  return {
    title: `Play ${game.title} Free Online`,
    description: game.description,
  };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  const related = getRelatedGames(game, 6);

  return (
    <div className="space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-300">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-sky-300">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/categories/${game.category.toLowerCase()}`}
              className="hover:text-sky-300"
            >
              {game.category}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-white">
            {game.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <GamePlayer game={game} />

          {/* Clear spacing below player controls to prevent accidental ad clicks */}
          <AdSlot slotId="game-below-player" format="horizontal" />

          <section className="rounded-2xl border border-white/10 bg-[#0f214d]/80 p-6">
            <h2 className="text-lg font-extrabold text-white">
              About {game.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              {game.description}
            </p>

            <h3 className="mt-5 text-sm font-bold uppercase tracking-wider text-sky-300">
              How to Play
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-200">
              {game.instructions.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-[#071330] px-3 py-1 text-xs font-semibold text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </section>

          <GameWalkthrough embedUrl={game.embedUrl} title={game.title} />
        </div>

        <aside className="space-y-6">
          <AdSlot slotId="game-sidebar-rect" format="rectangle" className="my-0" />

          <section aria-labelledby="related-heading" className="space-y-3">
            <h2
              id="related-heading"
              className="text-base font-extrabold text-white"
            >
              More Games Like This
            </h2>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {related.map((item) => (
                <GameCard key={item.slug} game={item} />
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

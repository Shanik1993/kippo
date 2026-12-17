import { AdSlot } from "@/components/AdSlot";
import { GameCard } from "@/components/GameCard";
import { GameCatalog } from "@/components/GameCatalog";
import { GAMES } from "@/data/games";

export default function HomePage() {
  const featured = GAMES.filter((g) => g.featured);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-[#0f2559] via-[#133275] to-[#0f2559] p-6 shadow-xl sm:p-8">
        <div className="max-w-2xl space-y-2">
          <p className="inline-block rounded-full bg-sky-400/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
            Instant Play • No Downloads
          </p>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Free Online Browser Games
          </h1>
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            Jump straight into arcade classics, brain-teasing puzzles, racing,
            and strategy games right in your browser.
          </p>
        </div>

        <div className="mt-6">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-sky-300">
            Featured Picks
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        </div>
      </section>

      <AdSlot slotId="home-top-banner" format="horizontal" />

      <GameCatalog games={GAMES} />

      <AdSlot slotId="home-bottom-banner" format="horizontal" />
    </div>
  );
}

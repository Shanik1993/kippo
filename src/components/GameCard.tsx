import Link from "next/link";
import type { Game } from "@/data/games";

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0f214d] shadow-lg transition duration-200 hover:-translate-y-1 hover:border-sky-400/60 hover:shadow-sky-500/20"
    >
      <div
        className="relative grid w-full place-items-center overflow-hidden"
        style={{
          aspectRatio: "16 / 10",
          background: `linear-gradient(135deg, ${game.accentFrom}, ${game.accentTo})`,
        }}
      >
        {game.thumb ? (
          <img
            src={game.thumb}
            alt={game.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <span
            aria-hidden="true"
            className="text-5xl drop-shadow-md transition-transform duration-200 group-hover:scale-110"
          >
            {game.icon}
          </span>
        )}

        <span className="absolute top-2.5 left-2.5 rounded-full bg-slate-950/80 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs">
          {game.category}
        </span>

        <span className="absolute right-2.5 bottom-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950 opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
          Play
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-1.5 p-3">
        <h3 className="truncate text-base font-bold text-white group-hover:text-sky-300">
          {game.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span>{game.plays} plays</span>
          <span aria-label={`Rated ${game.rating} out of 5`}>
            ★ {game.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}

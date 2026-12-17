"use client";

import { useRef, useState } from "react";
import type { Game } from "@/data/games";

interface GamePlayerProps {
  game: Game;
}

export function GamePlayer({ game }: GamePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  async function toggleFullscreen() {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fullscreen may be blocked by browser policy
    }
  }

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-2xl border border-white/15 bg-[#050d22] shadow-2xl"
    >
      <div
        className="relative w-full bg-black"
        style={{ aspectRatio: game.aspectRatio }}
      >
        <iframe
          key={`${game.slug}-${reloadKey}`}
          src={game.embedUrl}
          title={`${game.title} playable game`}
          className="h-full w-full border-0"
          allowFullScreen
          allow="autoplay; fullscreen; gamepad; clipboard-write"
          loading="eager"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0f214d] px-4 py-3">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="text-2xl">
            {game.icon}
          </span>
          <div>
            <h1 className="text-lg font-extrabold text-white">{game.title}</h1>
            <p className="text-xs text-slate-300">
              {game.category} • Provider: {game.provider}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="rounded-xl border border-white/15 bg-[#071330] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/10"
          >
            Restart Game
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="rounded-xl bg-sky-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-sky-300"
          >
            {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    VIDEO_OPTIONS?: {
      gameId: string;
      width: string;
      height: string;
      color: string;
      getAds: string;
    };
  }
}

function extractGameMonetizeId(embedUrl: string): string | null {
  const match = embedUrl.match(/html5\.gamemonetize\.co\/([^/]+)/i);
  return match ? match[1] : null;
}

interface GameWalkthroughProps {
  embedUrl: string;
  title: string;
}

export function GameWalkthrough({ embedUrl, title }: GameWalkthroughProps) {
  const gameId = extractGameMonetizeId(embedUrl);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded || !gameId) return;

    window.VIDEO_OPTIONS = {
      gameId,
      width: "100%",
      height: "420px",
      color: "#38bdf8",
      getAds: "true",
    };

    const existing = document.getElementById("gamemonetize-video-api");
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.id = "gamemonetize-video-api";
    script.src = "https://api.gamemonetize.com/video.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      const s = document.getElementById("gamemonetize-video-api");
      if (s) s.remove();
    };
  }, [loaded, gameId]);

  if (!gameId) return null;

  return (
    <section
      aria-labelledby="walkthrough-heading"
      className="rounded-2xl border border-white/10 bg-[#0f214d]/80 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="walkthrough-heading" className="text-lg font-extrabold text-white">
            {title} Walkthrough
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Stuck on a level? Watch a gameplay walkthrough video.
          </p>
        </div>

        {!loaded ? (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="rounded-xl bg-sky-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-sky-300"
          >
            Watch Walkthrough
          </button>
        ) : null}
      </div>

      {loaded ? (
        <div
          id="gamemonetize-video"
          className="mt-4 min-h-[420px] w-full overflow-hidden rounded-xl bg-black/40"
        />
      ) : null}
    </section>
  );
}

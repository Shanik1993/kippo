"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATEGORIES } from "@/data/games";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071330]/90 backdrop-blur-md">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-xl px-2 py-1 text-xl font-black tracking-tight text-white transition hover:text-sky-300"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-600 text-lg shadow-md shadow-sky-500/20"
          >
            🎮
          </span>
          <span>
            Kip<span className="text-sky-400">po</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-1.5">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
              pathname === "/"
                ? "bg-sky-400 text-slate-950"
                : "text-slate-200 hover:bg-white/10 hover:text-white"
            }`}
          >
            All Games
          </Link>
          {CATEGORIES.map((cat) => {
            const href = `/categories/${cat.toLowerCase()}`;
            const isActive = pathname === href;
            return (
              <Link
                key={cat}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-sky-400 text-slate-950"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

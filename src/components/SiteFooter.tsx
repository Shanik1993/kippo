import Link from "next/link";
import { CATEGORIES } from "@/data/games";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#050d22] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="text-lg font-black text-white">
            Kip<span className="text-sky-400">po</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Play free instant HTML5 browser games on desktop and mobile with no
            downloads required.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Categories
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <Link
                  href={`/categories/${cat.toLowerCase()}`}
                  className="text-slate-300 transition hover:text-sky-300"
                >
                  {cat} Games
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Information &amp; Legal
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-sky-300">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-sky-300">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-sky-300">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sky-300">
                Contact &amp; DMCA
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © 2026 Kippo. All rights reserved.
      </div>
    </footer>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about Kippo and our instant-play HTML5 games.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 rounded-2xl border border-white/10 bg-[#0f214d]/80 p-6 sm:p-8">
      <h1 className="text-2xl font-black text-white sm:text-3xl">About Us</h1>
      <p className="text-sm leading-relaxed text-slate-200">
        Kippo is a free browser gaming portal built for instant,
        no-download play across desktop and mobile devices. We curate
        open-source and partner-licensed HTML5 games across action, puzzle,
        arcade, racing, sports, and strategy categories.
      </p>
      <p className="text-sm leading-relaxed text-slate-200">
        Our goal is to keep the portal fast, safe, and accessible without
        intrusive popups or misleading links.
      </p>
    </article>
  );
}
